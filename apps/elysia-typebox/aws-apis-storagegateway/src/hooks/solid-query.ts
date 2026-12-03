import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetStorageGateway20130630ActivateGatewayKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ActivateGateway'] as const
}

export function getXAmzTargetStorageGateway20130630AddCacheKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.AddCache'] as const
}

export function getXAmzTargetStorageGateway20130630AddTagsToResourceKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource'] as const
}

export function getXAmzTargetStorageGateway20130630AddUploadBufferKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer'] as const
}

export function getXAmzTargetStorageGateway20130630AddWorkingStorageKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage'] as const
}

export function getXAmzTargetStorageGateway20130630AssignTapePoolKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.AssignTapePool'] as const
}

export function getXAmzTargetStorageGateway20130630AssociateFileSystemKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem'] as const
}

export function getXAmzTargetStorageGateway20130630AttachVolumeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.AttachVolume'] as const
}

export function getXAmzTargetStorageGateway20130630CancelArchivalKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CancelArchival'] as const
}

export function getXAmzTargetStorageGateway20130630CancelRetrievalKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval'] as const
}

export function getXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume'] as const
}

export function getXAmzTargetStorageGateway20130630CreateNFSFileShareKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare'] as const
}

export function getXAmzTargetStorageGateway20130630CreateSMBFileShareKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare'] as const
}

export function getXAmzTargetStorageGateway20130630CreateSnapshotKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot'] as const
}

export function getXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint'] as const
}

export function getXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume'] as const
}

export function getXAmzTargetStorageGateway20130630CreateTapePoolKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateTapePool'] as const
}

export function getXAmzTargetStorageGateway20130630CreateTapeWithBarcodeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode'] as const
}

export function getXAmzTargetStorageGateway20130630CreateTapesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.CreateTapes'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteChapCredentialsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteFileShareKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteGatewayKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteGateway'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteSnapshotScheduleKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteTapeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteTape'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteTapeArchiveKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteTapePoolKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool'] as const
}

export function getXAmzTargetStorageGateway20130630DeleteVolumeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DeleteVolume'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeCacheKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeCache'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeChapCredentialsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeGatewayInformationKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeNFSFileSharesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeSMBFileSharesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeSMBSettingsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeSnapshotScheduleKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeTapeArchivesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeTapesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeTapes'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeUploadBufferKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeVTLDevicesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices'] as const
}

export function getXAmzTargetStorageGateway20130630DescribeWorkingStorageKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage'] as const
}

export function getXAmzTargetStorageGateway20130630DetachVolumeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DetachVolume'] as const
}

export function getXAmzTargetStorageGateway20130630DisableGatewayKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DisableGateway'] as const
}

export function getXAmzTargetStorageGateway20130630DisassociateFileSystemKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem'] as const
}

export function getXAmzTargetStorageGateway20130630JoinDomainKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.JoinDomain'] as const
}

export function getXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies'] as const
}

export function getXAmzTargetStorageGateway20130630ListFileSharesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListFileShares'] as const
}

export function getXAmzTargetStorageGateway20130630ListFileSystemAssociationsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations'] as const
}

export function getXAmzTargetStorageGateway20130630ListGatewaysKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListGateways'] as const
}

export function getXAmzTargetStorageGateway20130630ListLocalDisksKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks'] as const
}

export function getXAmzTargetStorageGateway20130630ListTagsForResourceKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource'] as const
}

export function getXAmzTargetStorageGateway20130630ListTapePoolsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListTapePools'] as const
}

export function getXAmzTargetStorageGateway20130630ListTapesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListTapes'] as const
}

export function getXAmzTargetStorageGateway20130630ListVolumeInitiatorsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators'] as const
}

export function getXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints'] as const
}

export function getXAmzTargetStorageGateway20130630ListVolumesKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ListVolumes'] as const
}

export function getXAmzTargetStorageGateway20130630NotifyWhenUploadedKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded'] as const
}

export function getXAmzTargetStorageGateway20130630RefreshCacheKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.RefreshCache'] as const
}

export function getXAmzTargetStorageGateway20130630RemoveTagsFromResourceKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource'] as const
}

export function getXAmzTargetStorageGateway20130630ResetCacheKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ResetCache'] as const
}

export function getXAmzTargetStorageGateway20130630RetrieveTapeArchiveKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive'] as const
}

export function getXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint'] as const
}

export function getXAmzTargetStorageGateway20130630SetLocalConsolePasswordKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword'] as const
}

export function getXAmzTargetStorageGateway20130630SetSMBGuestPasswordKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword'] as const
}

export function getXAmzTargetStorageGateway20130630ShutdownGatewayKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway'] as const
}

export function getXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest'] as const
}

export function getXAmzTargetStorageGateway20130630StartGatewayKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.StartGateway'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateChapCredentialsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateFileSystemAssociationKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateGatewayInformationKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateNFSFileShareKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateSMBFileShareKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateSnapshotScheduleKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule'] as const
}

export function getXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeKey() {
  return ['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType'] as const
}

export function getPostXAmzTargetStorageGateway20130630ActivateGatewayMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ActivateGateway',
    '/#X-Amz-Target=StorageGateway_20130630.ActivateGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ActivateGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ActivateGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ActivateGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ActivateGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ActivateGateway']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ActivateGatewayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630AddCacheMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.AddCache',
    '/#X-Amz-Target=StorageGateway_20130630.AddCache',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630AddCacheMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630AddCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StorageGateway_20130630.AddCache'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630AddCache<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddCache']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630AddCacheMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630AddTagsToResourceMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.AddTagsToResource',
    '/#X-Amz-Target=StorageGateway_20130630.AddTagsToResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630AddTagsToResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630AddTagsToResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.AddTagsToResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630AddTagsToResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddTagsToResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630AddTagsToResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630AddUploadBufferMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer',
    '/#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630AddUploadBufferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630AddUploadBufferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630AddUploadBuffer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630AddUploadBufferMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630AddWorkingStorageMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage',
    '/#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630AddWorkingStorageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630AddWorkingStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630AddWorkingStorage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630AddWorkingStorageMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630AssignTapePoolMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.AssignTapePool',
    '/#X-Amz-Target=StorageGateway_20130630.AssignTapePool',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630AssignTapePoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630AssignTapePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.AssignTapePool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630AssignTapePool<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssignTapePool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630AssignTapePoolMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630AssociateFileSystemMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem',
    '/#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630AssociateFileSystemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630AssociateFileSystemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630AssociateFileSystem<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630AssociateFileSystemMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630AttachVolumeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.AttachVolume',
    '/#X-Amz-Target=StorageGateway_20130630.AttachVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630AttachVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630AttachVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.AttachVolume'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630AttachVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.AttachVolume']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630AttachVolumeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CancelArchivalMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CancelArchival',
    '/#X-Amz-Target=StorageGateway_20130630.CancelArchival',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CancelArchivalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CancelArchivalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CancelArchival'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CancelArchival<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelArchival']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630CancelArchivalMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CancelRetrievalMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CancelRetrieval',
    '/#X-Amz-Target=StorageGateway_20130630.CancelRetrieval',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CancelRetrievalMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CancelRetrievalMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CancelRetrieval'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CancelRetrieval<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CancelRetrieval']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630CancelRetrievalMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume',
    '/#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateCachediSCSIVolume<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateCachediSCSIVolume']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630CreateCachediSCSIVolumeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateNFSFileShareMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare',
    '/#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateNFSFileShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateNFSFileShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateNFSFileShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateNFSFileShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630CreateNFSFileShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateSMBFileShareMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare',
    '/#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateSMBFileShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateSMBFileShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateSMBFileShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSMBFileShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630CreateSMBFileShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateSnapshotMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateSnapshot',
    '/#X-Amz-Target=StorageGateway_20130630.CreateSnapshot',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateSnapshotMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateSnapshot'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateSnapshot<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshot']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630CreateSnapshotMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint',
    '/#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateSnapshotFromVolumeRecoveryPoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630CreateSnapshotFromVolumeRecoveryPointMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume',
    '/#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateStorediSCSIVolume<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateStorediSCSIVolume']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630CreateStorediSCSIVolumeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateTapePoolMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateTapePool',
    '/#X-Amz-Target=StorageGateway_20130630.CreateTapePool',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateTapePoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateTapePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateTapePool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateTapePool<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapePool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630CreateTapePoolMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateTapeWithBarcodeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode',
    '/#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateTapeWithBarcodeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateTapeWithBarcodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateTapeWithBarcode<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapeWithBarcode']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630CreateTapeWithBarcodeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630CreateTapesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.CreateTapes',
    '/#X-Amz-Target=StorageGateway_20130630.CreateTapes',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630CreateTapesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630CreateTapesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.CreateTapes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630CreateTapes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.CreateTapes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630CreateTapesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteAutomaticTapeCreationPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DeleteAutomaticTapeCreationPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteBandwidthRateLimit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteBandwidthRateLimit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DeleteBandwidthRateLimitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteChapCredentialsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteChapCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteChapCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteChapCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DeleteChapCredentialsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteFileShareMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteFileShare',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteFileShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteFileShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteFileShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteFileShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteFileShare<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteFileShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DeleteFileShareMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteGatewayMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteGateway',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteGateway']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DeleteGatewayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteSnapshotScheduleMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteSnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteSnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteSnapshotSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteSnapshotSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DeleteSnapshotScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteTapeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteTape',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteTape',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteTapeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteTapeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StorageGateway_20130630.DeleteTape'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteTape<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTape']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DeleteTapeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteTapeArchiveMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteTapeArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteTapeArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteTapeArchive<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DeleteTapeArchiveMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteTapePoolMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteTapePool',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteTapePool',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteTapePoolMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteTapePoolMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteTapePool'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteTapePool<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteTapePool']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DeleteTapePoolMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DeleteVolumeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DeleteVolume',
    '/#X-Amz-Target=StorageGateway_20130630.DeleteVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DeleteVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DeleteVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DeleteVolume'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DeleteVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DeleteVolume']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DeleteVolumeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeAvailabilityMonitorTest']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeAvailabilityMonitorTestMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeBandwidthRateLimitSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeBandwidthRateLimitScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeCacheMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeCache',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeCache',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeCacheMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeCache'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeCache<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCache']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DescribeCacheMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeChapCredentialsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeChapCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeChapCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeChapCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeChapCredentialsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeFileSystemAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeFileSystemAssociationsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeGatewayInformationMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeGatewayInformationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeGatewayInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeGatewayInformation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeGatewayInformation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeGatewayInformationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeMaintenanceStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeMaintenanceStartTime']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeMaintenanceStartTimeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeNFSFileSharesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeNFSFileSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeNFSFileSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeNFSFileShares<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeNFSFileSharesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeSMBFileSharesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeSMBFileSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeSMBFileSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeSMBFileShares<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeSMBFileSharesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeSMBSettingsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeSMBSettingsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeSMBSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeSMBSettings<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSMBSettings']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeSMBSettingsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeSnapshotScheduleMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeSnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeSnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeSnapshotSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeSnapshotSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeSnapshotScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeTapeArchivesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeTapeArchivesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeTapeArchivesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeTapeArchives<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeArchives']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeTapeArchivesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeTapeRecoveryPoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapeRecoveryPoints']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeTapeRecoveryPointsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeTapesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeTapes',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeTapes',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeTapesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeTapesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeTapes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeTapes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeTapes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DescribeTapesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeUploadBufferMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeUploadBufferMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeUploadBufferMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeUploadBuffer<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeUploadBufferMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeVTLDevicesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeVTLDevicesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeVTLDevicesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeVTLDevices<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeVTLDevices']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeVTLDevicesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DescribeWorkingStorageMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage',
    '/#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DescribeWorkingStorageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DescribeWorkingStorageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DescribeWorkingStorage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DescribeWorkingStorageMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DetachVolumeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DetachVolume',
    '/#X-Amz-Target=StorageGateway_20130630.DetachVolume',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DetachVolumeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DetachVolumeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DetachVolume'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DetachVolume<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DetachVolume']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DetachVolumeMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DisableGatewayMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DisableGateway',
    '/#X-Amz-Target=StorageGateway_20130630.DisableGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DisableGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DisableGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DisableGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DisableGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisableGateway']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630DisableGatewayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630DisassociateFileSystemMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem',
    '/#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630DisassociateFileSystemMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630DisassociateFileSystemMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630DisassociateFileSystem<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630DisassociateFileSystemMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630JoinDomainMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.JoinDomain',
    '/#X-Amz-Target=StorageGateway_20130630.JoinDomain',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630JoinDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630JoinDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StorageGateway_20130630.JoinDomain'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630JoinDomain<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.JoinDomain']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630JoinDomainMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies',
    '/#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListAutomaticTapeCreationPolicies']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630ListAutomaticTapeCreationPoliciesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListFileSharesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListFileShares',
    '/#X-Amz-Target=StorageGateway_20130630.ListFileShares',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListFileSharesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListFileSharesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListFileShares'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListFileShares<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileShares']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ListFileSharesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListFileSystemAssociationsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
    '/#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListFileSystemAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListFileSystemAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListFileSystemAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListFileSystemAssociations']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630ListFileSystemAssociationsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListGatewaysMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListGateways',
    '/#X-Amz-Target=StorageGateway_20130630.ListGateways',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListGatewaysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListGatewaysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListGateways'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListGateways<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListGateways']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ListGatewaysMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListLocalDisksMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListLocalDisks',
    '/#X-Amz-Target=StorageGateway_20130630.ListLocalDisks',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListLocalDisksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListLocalDisksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListLocalDisks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListLocalDisks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListLocalDisks']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ListLocalDisksMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListTagsForResource',
    '/#X-Amz-Target=StorageGateway_20130630.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630ListTagsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListTapePoolsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListTapePools',
    '/#X-Amz-Target=StorageGateway_20130630.ListTapePools',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListTapePoolsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListTapePoolsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListTapePools'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListTapePools<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapePools']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ListTapePoolsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListTapesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListTapes',
    '/#X-Amz-Target=StorageGateway_20130630.ListTapes',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListTapesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListTapesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StorageGateway_20130630.ListTapes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListTapes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListTapes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ListTapesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListVolumeInitiatorsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators',
    '/#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListVolumeInitiatorsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListVolumeInitiatorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListVolumeInitiators<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeInitiators']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630ListVolumeInitiatorsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints',
    '/#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListVolumeRecoveryPoints<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumeRecoveryPoints']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630ListVolumeRecoveryPointsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ListVolumesMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ListVolumes',
    '/#X-Amz-Target=StorageGateway_20130630.ListVolumes',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ListVolumesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ListVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ListVolumes'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ListVolumes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ListVolumes']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ListVolumesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630NotifyWhenUploadedMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded',
    '/#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630NotifyWhenUploadedMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630NotifyWhenUploadedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630NotifyWhenUploaded<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.NotifyWhenUploaded']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630NotifyWhenUploadedMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630RefreshCacheMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.RefreshCache',
    '/#X-Amz-Target=StorageGateway_20130630.RefreshCache',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630RefreshCacheMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630RefreshCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.RefreshCache'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630RefreshCache<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RefreshCache']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630RefreshCacheMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630RemoveTagsFromResourceMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource',
    '/#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630RemoveTagsFromResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630RemoveTagsFromResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630RemoveTagsFromResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RemoveTagsFromResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630RemoveTagsFromResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ResetCacheMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ResetCache',
    '/#X-Amz-Target=StorageGateway_20130630.ResetCache',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ResetCacheMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ResetCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=StorageGateway_20130630.ResetCache'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ResetCache<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ResetCache']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ResetCacheMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630RetrieveTapeArchiveMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive',
    '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630RetrieveTapeArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630RetrieveTapeArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630RetrieveTapeArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeArchive']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630RetrieveTapeArchiveMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint',
    '/#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPoint<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.RetrieveTapeRecoveryPoint']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630RetrieveTapeRecoveryPointMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630SetLocalConsolePasswordMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword',
    '/#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630SetLocalConsolePasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630SetLocalConsolePasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630SetLocalConsolePassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetLocalConsolePassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630SetLocalConsolePasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630SetSMBGuestPasswordMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword',
    '/#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630SetSMBGuestPasswordMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630SetSMBGuestPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630SetSMBGuestPassword<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.SetSMBGuestPassword']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630SetSMBGuestPasswordMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630ShutdownGatewayMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.ShutdownGateway',
    '/#X-Amz-Target=StorageGateway_20130630.ShutdownGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630ShutdownGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630ShutdownGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.ShutdownGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630ShutdownGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.ShutdownGateway']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630ShutdownGatewayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest',
    '/#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630StartAvailabilityMonitorTest<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartAvailabilityMonitorTest']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630StartAvailabilityMonitorTestMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630StartGatewayMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.StartGateway',
    '/#X-Amz-Target=StorageGateway_20130630.StartGateway',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630StartGatewayMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630StartGatewayMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.StartGateway'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630StartGateway<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.StartGateway']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetStorageGateway20130630StartGatewayMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateAutomaticTapeCreationPolicy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateAutomaticTapeCreationPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimit<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimit']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateBandwidthRateLimitSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateBandwidthRateLimitScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateChapCredentialsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateChapCredentialsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateChapCredentialsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateChapCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateChapCredentials']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateChapCredentialsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateFileSystemAssociationMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateFileSystemAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateFileSystemAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateFileSystemAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateFileSystemAssociationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateGatewayInformationMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateGatewayInformationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateGatewayInformationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateGatewayInformation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewayInformation']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateGatewayInformationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNow<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateGatewaySoftwareNow']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateGatewaySoftwareNowMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateMaintenanceStartTime<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateMaintenanceStartTime']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateMaintenanceStartTimeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateNFSFileShareMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateNFSFileShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateNFSFileShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateNFSFileShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateNFSFileShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateSMBFileShare<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShare']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibility<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBFileShareVisibility']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateSMBFileShareVisibilityMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateSMBLocalGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBLocalGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateSMBLocalGroupsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSMBSecurityStrategy']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateSMBSecurityStrategyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateSnapshotScheduleMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateSnapshotScheduleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateSnapshotScheduleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateSnapshotSchedule<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateSnapshotSchedule']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateSnapshotScheduleMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeMutationKey() {
  return [
    '#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType',
    '/#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType',
    'POST',
  ] as const
}

export function getPostXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetStorageGateway20130630UpdateVTLDeviceType<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=StorageGateway_20130630.UpdateVTLDeviceType']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostXAmzTargetStorageGateway20130630UpdateVTLDeviceTypeMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
