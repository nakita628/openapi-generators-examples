import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSFMS20180101AssociateAdminAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101AssociateAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101AssociateAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101AssociateAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101AssociateAdminAccountMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall',
    '/#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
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
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.AssociateThirdPartyFirewall']['post']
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
      getPostXAmzTargetAWSFMS20180101AssociateThirdPartyFirewallMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101BatchAssociateResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
    '/#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101BatchAssociateResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101BatchAssociateResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101BatchAssociateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchAssociateResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101BatchAssociateResourceMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101BatchDisassociateResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource',
    '/#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101BatchDisassociateResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101BatchDisassociateResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101BatchDisassociateResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.BatchDisassociateResource']['post']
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
      getPostXAmzTargetAWSFMS20180101BatchDisassociateResourceMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101DeleteAppsListMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteAppsList',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteAppsList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101DeleteAppsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101DeleteAppsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101DeleteAppsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteAppsList']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101DeleteAppsListMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101DeleteNotificationChannelMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101DeleteNotificationChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101DeleteNotificationChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101DeleteNotificationChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteNotificationChannel']['post']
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
      getPostXAmzTargetAWSFMS20180101DeleteNotificationChannelMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101DeletePolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeletePolicy',
    '/#X-Amz-Target=AWSFMS_20180101.DeletePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101DeletePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101DeletePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.DeletePolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101DeletePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeletePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101DeletePolicyMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101DeleteProtocolsListMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101DeleteProtocolsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101DeleteProtocolsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101DeleteProtocolsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteProtocolsList']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101DeleteProtocolsListMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101DeleteResourceSetMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet',
    '/#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101DeleteResourceSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101DeleteResourceSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101DeleteResourceSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DeleteResourceSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101DeleteResourceSetMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101DisassociateAdminAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101DisassociateAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101DisassociateAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101DisassociateAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101DisassociateAdminAccountMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
    '/#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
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
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.DisassociateThirdPartyFirewall']['post']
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
      getPostXAmzTargetAWSFMS20180101DisassociateThirdPartyFirewallMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetAdminAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.GetAdminAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminAccount']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetAdminAccountMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetAdminScopeMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetAdminScope',
    '/#X-Amz-Target=AWSFMS_20180101.GetAdminScope',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetAdminScopeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetAdminScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetAdminScope'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetAdminScope<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAdminScope']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetAdminScopeMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetAppsListMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetAppsList',
    '/#X-Amz-Target=AWSFMS_20180101.GetAppsList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetAppsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetAppsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetAppsList'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetAppsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetAppsList']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetAppsListMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetComplianceDetailMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail',
    '/#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetComplianceDetailMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetComplianceDetailMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetComplianceDetail<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetComplianceDetail']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetComplianceDetailMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetNotificationChannelMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
    '/#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetNotificationChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetNotificationChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetNotificationChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetNotificationChannel']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetNotificationChannelMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetPolicy',
    '/#X-Amz-Target=AWSFMS_20180101.GetPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetPolicyMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetProtectionStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
    '/#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetProtectionStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetProtectionStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetProtectionStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtectionStatus']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetProtectionStatusMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetProtocolsListMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
    '/#X-Amz-Target=AWSFMS_20180101.GetProtocolsList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetProtocolsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetProtocolsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetProtocolsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetProtocolsList']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetProtocolsListMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetResourceSetMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
    '/#X-Amz-Target=AWSFMS_20180101.GetResourceSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetResourceSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetResourceSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.GetResourceSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetResourceSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetResourceSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetResourceSetMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    '/#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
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
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatus<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetThirdPartyFirewallAssociationStatus']['post']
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
      getPostXAmzTargetAWSFMS20180101GetThirdPartyFirewallAssociationStatusMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101GetViolationDetailsMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
    '/#X-Amz-Target=AWSFMS_20180101.GetViolationDetails',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101GetViolationDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101GetViolationDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.GetViolationDetails'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101GetViolationDetails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.GetViolationDetails']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101GetViolationDetailsMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
    '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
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
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization']['post']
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
      getPostXAmzTargetAWSFMS20180101ListAdminAccountsForOrganizationMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListAdminsManagingAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
    '/#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListAdminsManagingAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListAdminsManagingAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListAdminsManagingAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAdminsManagingAccount']['post']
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
      getPostXAmzTargetAWSFMS20180101ListAdminsManagingAccountMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListAppsListsMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
    '/#X-Amz-Target=AWSFMS_20180101.ListAppsLists',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListAppsListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListAppsListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListAppsLists'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListAppsLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListAppsLists']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListAppsListsMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListComplianceStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
    '/#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListComplianceStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListComplianceStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListComplianceStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListComplianceStatus']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListComplianceStatusMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListDiscoveredResourcesMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
    '/#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListDiscoveredResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListDiscoveredResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListDiscoveredResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListDiscoveredResources']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListDiscoveredResourcesMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListMemberAccountsMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
    '/#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListMemberAccountsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListMemberAccountsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListMemberAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListMemberAccounts']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListMemberAccountsMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListPoliciesMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListPolicies',
    '/#X-Amz-Target=AWSFMS_20180101.ListPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListPolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListPolicies']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListPoliciesMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListProtocolsListsMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists',
    '/#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListProtocolsListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListProtocolsListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListProtocolsLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListProtocolsLists']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListProtocolsListsMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListResourceSetResourcesMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
    '/#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListResourceSetResourcesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListResourceSetResourcesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListResourceSetResources<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSetResources']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListResourceSetResourcesMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListResourceSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
    '/#X-Amz-Target=AWSFMS_20180101.ListResourceSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListResourceSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListResourceSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.ListResourceSets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListResourceSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListResourceSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListResourceSetsMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListTagsForResource',
    '/#X-Amz-Target=AWSFMS_20180101.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
    '/#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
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
          (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.ListThirdPartyFirewallFirewallPolicies']['post']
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
      getPostXAmzTargetAWSFMS20180101ListThirdPartyFirewallFirewallPoliciesMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101PutAdminAccountMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutAdminAccount',
    '/#X-Amz-Target=AWSFMS_20180101.PutAdminAccount',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101PutAdminAccountMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101PutAdminAccountMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101PutAdminAccount<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAdminAccount']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101PutAdminAccountMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101PutAppsListMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutAppsList',
    '/#X-Amz-Target=AWSFMS_20180101.PutAppsList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101PutAppsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101PutAppsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutAppsList'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101PutAppsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutAppsList']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101PutAppsListMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101PutNotificationChannelMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel',
    '/#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101PutNotificationChannelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101PutNotificationChannelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101PutNotificationChannel<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']>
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
                (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutNotificationChannel']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101PutNotificationChannelMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101PutPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutPolicy',
    '/#X-Amz-Target=AWSFMS_20180101.PutPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101PutPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101PutPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101PutPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101PutPolicyMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101PutProtocolsListMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutProtocolsList',
    '/#X-Amz-Target=AWSFMS_20180101.PutProtocolsList',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101PutProtocolsListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101PutProtocolsListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101PutProtocolsList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutProtocolsList']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101PutProtocolsListMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101PutResourceSetMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.PutResourceSet',
    '/#X-Amz-Target=AWSFMS_20180101.PutResourceSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101PutResourceSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101PutResourceSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.PutResourceSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101PutResourceSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.PutResourceSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101PutResourceSetMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.TagResource',
    '/#X-Amz-Target=AWSFMS_20180101.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101TagResourceMutationOptions<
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

export function getPostXAmzTargetAWSFMS20180101UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSFMS_20180101.UntagResource',
    '/#X-Amz-Target=AWSFMS_20180101.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSFMS20180101UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSFMS20180101UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSFMS_20180101.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSFMS20180101UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSFMS_20180101.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSFMS20180101UntagResourceMutationOptions<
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
