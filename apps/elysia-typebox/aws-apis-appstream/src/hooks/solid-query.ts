import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceAssociateFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCopyImageKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CopyImage'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateAppBlockKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateApplicationKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateApplication'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateEntitlementKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateImageBuilderKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateStackKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateStack'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateStreamingURLKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceCreateUserKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.CreateUser'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteAppBlockKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteApplicationKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteEntitlementKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteImageKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteImage'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteStackKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteStack'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDeleteUserKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DeleteUser'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeApplicationsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeFleetsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeImagesKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeImages'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeSessionsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeStacksKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDescribeUsersKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDisableUserKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DisableUser'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceDisassociateFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceEnableUserKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.EnableUser'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceExpireSessionKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.ExpireSession'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceListAssociatedStacksKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceListTagsForResourceKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceStartFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.StartFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceStartImageBuilderKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceStopFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.StopFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceStopImageBuilderKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceTagResourceKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.TagResource'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceUntagResourceKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.UntagResource'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceUpdateApplicationKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceUpdateEntitlementKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceUpdateFleetKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions'] as const
}

export function getXAmzTargetPhotonAdminProxyServiceUpdateStackKey() {
  return ['#X-Amz-Target=PhotonAdminProxyService.UpdateStack'] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceAssociateFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.AssociateFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceAssociateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceAssociateFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
    '/#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
    '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCopyImageMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CopyImage',
    '/#X-Amz-Target=PhotonAdminProxyService.CopyImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCopyImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCopyImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=PhotonAdminProxyService.CopyImage'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCopyImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceCopyImageMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateAppBlockMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateAppBlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateAppBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateAppBlock<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceCreateAppBlockMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateApplicationMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateApplication',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateApplicationMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateEntitlementMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateEntitlementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateEntitlementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateEntitlementMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceCreateFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURL<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateStackMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateStack',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateStack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceCreateStackMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateStreamingURLMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateStreamingURLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateStreamingURLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateStreamingURL<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateStreamingURLMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUserMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateUser',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceCreateUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=PhotonAdminProxyService.CreateUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceCreateUserMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteAppBlockMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteAppBlockMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteAppBlockMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteAppBlock<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDeleteAppBlockMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteApplicationMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteApplication',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDeleteApplicationMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteEntitlementMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteEntitlementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteEntitlementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDeleteEntitlementMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDeleteFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImageMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteImage',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteImage',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImageMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteImage'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDeleteImageMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteStackMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteStack',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteStack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDeleteStackMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteUserMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDeleteUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=PhotonAdminProxyService.DeleteUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDeleteUserMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeApplications'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeEntitlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeFleetsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeFleetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeFleetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeFleets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeFleets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDescribeFleetsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeImageBuilders<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImagesMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImagesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeImages'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeImages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDescribeImagesMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeSessionsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeSessionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeSessions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeSessionsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeStacksMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeStacksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeStacks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeStacks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDescribeStacksMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUsersMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUsersMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDescribeUsersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DescribeUsers'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDescribeUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDescribeUsersMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDisableUserMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisableUser',
    '/#X-Amz-Target=PhotonAdminProxyService.DisableUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisableUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDisableUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DisableUser'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDisableUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceDisableUserMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceDisassociateFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceDisassociateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceDisassociateFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceEnableUserMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.EnableUser',
    '/#X-Amz-Target=PhotonAdminProxyService.EnableUser',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceEnableUserMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceEnableUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=PhotonAdminProxyService.EnableUser'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceEnableUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceEnableUserMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceExpireSessionMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
    '/#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceExpireSessionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceExpireSessionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.ExpireSession'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceExpireSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceExpireSessionMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
    '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceListAssociatedFleets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceListAssociatedStacksMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
    '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceListAssociatedStacksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceListAssociatedStacksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceListAssociatedStacks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceListAssociatedStacksMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
    '/#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceListEntitledApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource',
    '/#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceStartFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StartFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.StartFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceStartFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceStartFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=PhotonAdminProxyService.StartFleet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceStartFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceStartFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceStartImageBuilderMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceStartImageBuilderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceStartImageBuilderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceStartImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceStartImageBuilderMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceStopFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StopFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.StopFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceStopFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceStopFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=PhotonAdminProxyService.StopFleet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceStopFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceStopFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceStopImageBuilderMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceStopImageBuilderMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceStopImageBuilderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceStopImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceStopImageBuilderMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceTagResourceMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.TagResource',
    '/#X-Amz-Target=PhotonAdminProxyService.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceTagResourceMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UntagResource',
    '/#X-Amz-Target=PhotonAdminProxyService.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceUntagResourceMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateApplicationMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateApplicationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceUpdateApplicationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.UpdateApplication'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceUpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceUpdateApplicationMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateEntitlementMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateEntitlementMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceUpdateEntitlementMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceUpdateEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceUpdateEntitlementMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateFleetMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateFleetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceUpdateFleetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.UpdateFleet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceUpdateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceUpdateFleetMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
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
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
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
      getPostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsMutationOptions<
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

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateStackMutationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetPhotonAdminProxyServiceUpdateStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=PhotonAdminProxyService.UpdateStack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetPhotonAdminProxyServiceUpdateStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']>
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
                (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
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
    const mutationDefaults = getPostXAmzTargetPhotonAdminProxyServiceUpdateStackMutationOptions<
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
