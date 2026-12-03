import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSFMS20180101AssociateAdminAccountKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount'] as const
}

export function getXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall'] as const
}

export function getXAmzTargetAWSFMS20180101BatchAssociateResourceKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource'] as const
}

export function getXAmzTargetAWSFMS20180101BatchDisassociateResourceKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource'] as const
}

export function getXAmzTargetAWSFMS20180101DeleteAppsListKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList'] as const
}

export function getXAmzTargetAWSFMS20180101DeleteNotificationChannelKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel'] as const
}

export function getXAmzTargetAWSFMS20180101DeletePolicyKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.DeletePolicy'] as const
}

export function getXAmzTargetAWSFMS20180101DeleteProtocolsListKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList'] as const
}

export function getXAmzTargetAWSFMS20180101DeleteResourceSetKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet'] as const
}

export function getXAmzTargetAWSFMS20180101DisassociateAdminAccountKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount'] as const
}

export function getXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall'] as const
}

export function getXAmzTargetAWSFMS20180101GetAdminAccountKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount'] as const
}

export function getXAmzTargetAWSFMS20180101GetAdminScopeKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetAdminScope'] as const
}

export function getXAmzTargetAWSFMS20180101GetAppsListKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetAppsList'] as const
}

export function getXAmzTargetAWSFMS20180101GetComplianceDetailKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail'] as const
}

export function getXAmzTargetAWSFMS20180101GetNotificationChannelKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel'] as const
}

export function getXAmzTargetAWSFMS20180101GetPolicyKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetPolicy'] as const
}

export function getXAmzTargetAWSFMS20180101GetProtectionStatusKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus'] as const
}

export function getXAmzTargetAWSFMS20180101GetProtocolsListKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList'] as const
}

export function getXAmzTargetAWSFMS20180101GetResourceSetKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetResourceSet'] as const
}

export function getXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'] as const
}

export function getXAmzTargetAWSFMS20180101GetViolationDetailsKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails'] as const
}

export function getXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization'] as const
}

export function getXAmzTargetAWSFMS20180101ListAdminsManagingAccountKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount'] as const
}

export function getXAmzTargetAWSFMS20180101ListAppsListsKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListAppsLists'] as const
}

export function getXAmzTargetAWSFMS20180101ListComplianceStatusKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus'] as const
}

export function getXAmzTargetAWSFMS20180101ListDiscoveredResourcesKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources'] as const
}

export function getXAmzTargetAWSFMS20180101ListMemberAccountsKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts'] as const
}

export function getXAmzTargetAWSFMS20180101ListPoliciesKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListPolicies'] as const
}

export function getXAmzTargetAWSFMS20180101ListProtocolsListsKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists'] as const
}

export function getXAmzTargetAWSFMS20180101ListResourceSetResourcesKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources'] as const
}

export function getXAmzTargetAWSFMS20180101ListResourceSetsKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListResourceSets'] as const
}

export function getXAmzTargetAWSFMS20180101ListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource'] as const
}

export function getXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies'] as const
}

export function getXAmzTargetAWSFMS20180101PutAdminAccountKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount'] as const
}

export function getXAmzTargetAWSFMS20180101PutAppsListKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.PutAppsList'] as const
}

export function getXAmzTargetAWSFMS20180101PutNotificationChannelKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel'] as const
}

export function getXAmzTargetAWSFMS20180101PutPolicyKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.PutPolicy'] as const
}

export function getXAmzTargetAWSFMS20180101PutProtocolsListKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList'] as const
}

export function getXAmzTargetAWSFMS20180101PutResourceSetKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.PutResourceSet'] as const
}

export function getXAmzTargetAWSFMS20180101TagResourceKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.TagResource'] as const
}

export function getXAmzTargetAWSFMS20180101UntagResourceKey() {
  return ['#X-Amz-Target=AWSFMS_20180101.UntagResource'] as const
}

export function getPostXAmzTargetAWSFMS20180101AssociateAdminAccountKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101AssociateAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101AssociateAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall',
    '/#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101BatchAssociateResourceKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
    '/#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101BatchAssociateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101BatchAssociateResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101BatchDisassociateResourceKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource',
    '/#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101BatchDisassociateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101BatchDisassociateResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101DeleteAppsListKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteAppsList',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteAppsList',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101DeleteAppsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101DeleteAppsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101DeleteNotificationChannelKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101DeleteNotificationChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101DeleteNotificationChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101DeletePolicyKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeletePolicy',
    '/#X-Amz-Target=AWSFMS_20180101.DeletePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101DeletePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101DeletePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.DeletePolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101DeleteProtocolsListKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101DeleteProtocolsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101DeleteProtocolsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101DeleteResourceSetKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101DeleteResourceSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101DeleteResourceSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101DisassociateAdminAccountKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101DisassociateAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101DisassociateAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
    '/#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetAdminAccountKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetAdminScopeKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetAdminScope',
    '/#X-Amz-Target=AWSFMS_20180101.GetAdminScope',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetAdminScope<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetAdminScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetAdminScope'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetAppsListKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetAppsList',
    '/#X-Amz-Target=AWSFMS_20180101.GetAppsList',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetAppsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetAppsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetAppsList'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetComplianceDetailKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail',
    '/#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetComplianceDetail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetComplianceDetailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetNotificationChannelKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
    '/#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetNotificationChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetNotificationChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetPolicyKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetPolicy',
    '/#X-Amz-Target=AWSFMS_20180101.GetPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetPolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetProtectionStatusKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
    '/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetProtectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetProtectionStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetProtocolsListKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
    '/#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetProtocolsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetProtocolsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetResourceSetKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
    '/#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetResourceSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetResourceSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetResourceSet'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    '/#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101GetViolationDetailsKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
    '/#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101GetViolationDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101GetViolationDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.GetViolationDetails'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
    '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListAdminsManagingAccountKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
    '/#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListAdminsManagingAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListAdminsManagingAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListAppsListsKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
    '/#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListAppsLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListAppsListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListAppsLists'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListComplianceStatusKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
    '/#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListComplianceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListComplianceStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListDiscoveredResourcesKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
    '/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListDiscoveredResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListDiscoveredResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListMemberAccountsKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
    '/#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListMemberAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListMemberAccountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListPoliciesKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListPolicies',
    '/#X-Amz-Target=AWSFMS_20180101.ListPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListPolicies'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListProtocolsListsKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists',
    '/#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListProtocolsLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListProtocolsListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListResourceSetResourcesKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
    '/#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListResourceSetResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListResourceSetResourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListResourceSetsKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
    '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListResourceSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListResourceSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListResourceSets'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListTagsForResource',
    '/#X-Amz-Target=AWSFMS_20180101.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
    '/#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101PutAdminAccountKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.PutAdminAccount',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101PutAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101PutAdminAccountKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101PutAppsListKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutAppsList',
    '/#X-Amz-Target=AWSFMS_20180101.PutAppsList',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101PutAppsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101PutAppsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutAppsList'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101PutNotificationChannelKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel',
    '/#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101PutNotificationChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101PutNotificationChannelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101PutPolicyKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutPolicy',
    '/#X-Amz-Target=AWSFMS_20180101.PutPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101PutPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101PutPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutPolicy'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101PutProtocolsListKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutProtocolsList',
    '/#X-Amz-Target=AWSFMS_20180101.PutProtocolsList',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101PutProtocolsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101PutProtocolsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101PutResourceSetKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutResourceSet',
    '/#X-Amz-Target=AWSFMS_20180101.PutResourceSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101PutResourceSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101PutResourceSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutResourceSet'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101TagResourceKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.TagResource',
    '/#X-Amz-Target=AWSFMS_20180101.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.TagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSFMS20180101UntagResourceKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.UntagResource',
    '/#X-Amz-Target=AWSFMS_20180101.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSFMS20180101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSFMS20180101UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.UntagResource'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
