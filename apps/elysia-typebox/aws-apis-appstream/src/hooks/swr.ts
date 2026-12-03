import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceAssociateApplicationToEntitlementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.AssociateApplicationToEntitlement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceAssociateFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.AssociateFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceAssociateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceAssociateFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.AssociateFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.AssociateFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
    '/#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceBatchAssociateUserStackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.BatchAssociateUserStack'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
    '/#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceBatchDisassociateUserStackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.BatchDisassociateUserStack'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCopyImageKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CopyImage',
    '/#X-Amz-Target=PhotonAdminProxyService.CopyImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCopyImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCopyImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CopyImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CopyImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateAppBlockKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateAppBlock<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateAppBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateAppBlock'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateApplicationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateApplication',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateDirectoryConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateDirectoryConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateEntitlementKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateEntitlementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateEntitlement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilder'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURL<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateImageBuilderStreamingURLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateImageBuilderStreamingURL'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateStackKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateStack',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateStack',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateStackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStack']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateStack'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateStreamingURLKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateStreamingURL<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateStreamingURLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateStreamingURL'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImage<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateUpdatedImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateUpdatedImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateUsageReportSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateUsageReportSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceCreateUserKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.CreateUser',
    '/#X-Amz-Target=PhotonAdminProxyService.CreateUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceCreateUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceCreateUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.CreateUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.CreateUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteAppBlockKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteAppBlock<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteAppBlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteAppBlock'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteApplicationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteApplication',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteDirectoryConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteDirectoryConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteEntitlementKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteEntitlementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteEntitlement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImageKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteImage',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteImage',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteImage<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImage']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteImage'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteImageBuilderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteImageBuilder'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteImagePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteImagePermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteStackKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteStack',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteStack',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteStackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteStack']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteStack'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteUsageReportSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteUsageReportSubscription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDeleteUserKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
    '/#X-Amz-Target=PhotonAdminProxyService.DeleteUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDeleteUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDeleteUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DeleteUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DeleteUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeAppBlocksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeAppBlocks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationFleetAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeApplicationFleetAssociations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeApplications',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeApplications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeApplications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeDirectoryConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeDirectoryConfigs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeEntitlements<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeEntitlements'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeFleetsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeFleets',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeFleets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeFleetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeFleets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeFleets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeImageBuilders<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeImageBuildersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeImageBuilders'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeImagePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeImagePermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeImagesKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeImages',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeImages<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeImagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeImages']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeImages'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeSessionsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeSessions',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeSessions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeSessions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeSessions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeStacksKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeStacks',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeStacks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeStacksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeStacks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeStacks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeUsageReportSubscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeUsageReportSubscriptions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeUserStackAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeUserStackAssociations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDescribeUsersKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
    '/#X-Amz-Target=PhotonAdminProxyService.DescribeUsers',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDescribeUsers<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDescribeUsersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DescribeUsers']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DescribeUsers'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisableUserKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisableUser',
    '/#X-Amz-Target=PhotonAdminProxyService.DisableUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDisableUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDisableUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisableUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DisableUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDisassociateApplicationFromEntitlementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DisassociateApplicationFromEntitlement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceDisassociateFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceDisassociateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceDisassociateFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.DisassociateFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceEnableUserKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.EnableUser',
    '/#X-Amz-Target=PhotonAdminProxyService.EnableUser',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceEnableUser<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceEnableUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.EnableUser']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.EnableUser'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceExpireSessionKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
    '/#X-Amz-Target=PhotonAdminProxyService.ExpireSession',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceExpireSession<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceExpireSessionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ExpireSession']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.ExpireSession'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
    '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceListAssociatedFleets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceListAssociatedFleetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedFleets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceListAssociatedStacksKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
    '/#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceListAssociatedStacks<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceListAssociatedStacksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.ListAssociatedStacks'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
    '/#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceListEntitledApplications<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceListEntitledApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.ListEntitledApplications'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceListTagsForResourceKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource',
    '/#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceStartFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StartFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.StartFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceStartFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceStartFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.StartFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceStartImageBuilderKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceStartImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceStartImageBuilderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.StartImageBuilder'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceStopFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StopFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.StopFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceStopFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceStopFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.StopFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceStopImageBuilderKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
    '/#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceStopImageBuilder<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceStopImageBuilderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.StopImageBuilder'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceTagResourceKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.TagResource',
    '/#X-Amz-Target=PhotonAdminProxyService.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceUntagResourceKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UntagResource',
    '/#X-Amz-Target=PhotonAdminProxyService.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateApplicationKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateApplication',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceUpdateApplication<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceUpdateApplicationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateApplication']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.UpdateApplication'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceUpdateDirectoryConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.UpdateDirectoryConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateEntitlementKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceUpdateEntitlement<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceUpdateEntitlementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.UpdateEntitlement'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateFleetKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateFleet',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceUpdateFleet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceUpdateFleetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateFleet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.UpdateFleet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceUpdateImagePermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.UpdateImagePermissions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetPhotonAdminProxyServiceUpdateStackKey() {
  return [
    '#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
    '/#X-Amz-Target=PhotonAdminProxyService.UpdateStack',
    'POST',
  ] as const
}

export function usePostXAmzTargetPhotonAdminProxyServiceUpdateStack<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetPhotonAdminProxyServiceUpdateStackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=PhotonAdminProxyService.UpdateStack']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=PhotonAdminProxyService.UpdateStack'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
