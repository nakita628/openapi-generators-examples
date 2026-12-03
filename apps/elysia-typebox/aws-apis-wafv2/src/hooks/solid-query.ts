import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetAWSWAF20190729AssociateWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL'] as const
}

export function getXAmzTargetAWSWAF20190729CheckCapacityKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.CheckCapacity'] as const
}

export function getXAmzTargetAWSWAF20190729CreateAPIKeyKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey'] as const
}

export function getXAmzTargetAWSWAF20190729CreateIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.CreateIPSet'] as const
}

export function getXAmzTargetAWSWAF20190729CreateRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20190729CreateRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20190729CreateWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.CreateWebACL'] as const
}

export function getXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups'] as const
}

export function getXAmzTargetAWSWAF20190729DeleteIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet'] as const
}

export function getXAmzTargetAWSWAF20190729DeleteLoggingConfigurationKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration'] as const
}

export function getXAmzTargetAWSWAF20190729DeletePermissionPolicyKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy'] as const
}

export function getXAmzTargetAWSWAF20190729DeleteRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20190729DeleteRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20190729DeleteWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL'] as const
}

export function getXAmzTargetAWSWAF20190729DescribeManagedRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20190729DisassociateWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL'] as const
}

export function getXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl'] as const
}

export function getXAmzTargetAWSWAF20190729GetDecryptedAPIKeyKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey'] as const
}

export function getXAmzTargetAWSWAF20190729GetIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetIPSet'] as const
}

export function getXAmzTargetAWSWAF20190729GetLoggingConfigurationKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration'] as const
}

export function getXAmzTargetAWSWAF20190729GetManagedRuleSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet'] as const
}

export function getXAmzTargetAWSWAF20190729GetMobileSdkReleaseKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease'] as const
}

export function getXAmzTargetAWSWAF20190729GetPermissionPolicyKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy'] as const
}

export function getXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys'] as const
}

export function getXAmzTargetAWSWAF20190729GetRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20190729GetRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20190729GetSampledRequestsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests'] as const
}

export function getXAmzTargetAWSWAF20190729GetWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetWebACL'] as const
}

export function getXAmzTargetAWSWAF20190729GetWebACLForResourceKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource'] as const
}

export function getXAmzTargetAWSWAF20190729ListAPIKeysKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys'] as const
}

export function getXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions'] as const
}

export function getXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups'] as const
}

export function getXAmzTargetAWSWAF20190729ListIPSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListIPSets'] as const
}

export function getXAmzTargetAWSWAF20190729ListLoggingConfigurationsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations'] as const
}

export function getXAmzTargetAWSWAF20190729ListManagedRuleSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets'] as const
}

export function getXAmzTargetAWSWAF20190729ListMobileSdkReleasesKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases'] as const
}

export function getXAmzTargetAWSWAF20190729ListRegexPatternSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets'] as const
}

export function getXAmzTargetAWSWAF20190729ListResourcesForWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL'] as const
}

export function getXAmzTargetAWSWAF20190729ListRuleGroupsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups'] as const
}

export function getXAmzTargetAWSWAF20190729ListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource'] as const
}

export function getXAmzTargetAWSWAF20190729ListWebACLsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.ListWebACLs'] as const
}

export function getXAmzTargetAWSWAF20190729PutLoggingConfigurationKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration'] as const
}

export function getXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions'] as const
}

export function getXAmzTargetAWSWAF20190729PutPermissionPolicyKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy'] as const
}

export function getXAmzTargetAWSWAF20190729TagResourceKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.TagResource'] as const
}

export function getXAmzTargetAWSWAF20190729UntagResourceKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.UntagResource'] as const
}

export function getXAmzTargetAWSWAF20190729UpdateIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet'] as const
}

export function getXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate'] as const
}

export function getXAmzTargetAWSWAF20190729UpdateRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20190729UpdateRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20190729UpdateWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL'] as const
}

export function getPostXAmzTargetAWSWAF20190729AssociateWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.AssociateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.AssociateWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729AssociateWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729AssociateWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729AssociateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729AssociateWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729CheckCapacityMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
    '/#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729CheckCapacityMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729CheckCapacityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CheckCapacity'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729CheckCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729CheckCapacityMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729CreateAPIKeyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateAPIKey',
    '/#X-Amz-Target=AWSWAF_20190729.CreateAPIKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729CreateAPIKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729CreateAPIKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729CreateAPIKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729CreateAPIKeyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729CreateIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729CreateIPSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729CreateIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729CreateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729CreateIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729CreateRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729CreateRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729CreateRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729CreateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729CreateRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729CreateRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729CreateRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729CreateRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729CreateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729CreateRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729CreateWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729CreateWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729CreateWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729CreateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729CreateWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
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
      getPostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DeleteIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DeleteIPSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DeleteIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DeleteIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729DeleteIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DeleteLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DeleteLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DeleteLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DeleteLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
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
      getPostXAmzTargetAWSWAF20190729DeleteLoggingConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DeletePermissionPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DeletePermissionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DeletePermissionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DeletePermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729DeletePermissionPolicyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DeleteRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DeleteRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DeleteRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DeleteRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729DeleteRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DeleteRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DeleteRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DeleteRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DeleteRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729DeleteRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DeleteWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DeleteWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DeleteWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DeleteWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729DeleteWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DescribeManagedRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DescribeManagedRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DescribeManagedRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DescribeManagedRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729DescribeManagedRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729DisassociateWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729DisassociateWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729DisassociateWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729DisassociateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729DisassociateWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl',
    '/#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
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
      getPostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetDecryptedAPIKeyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
    '/#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetDecryptedAPIKeyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetDecryptedAPIKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetDecryptedAPIKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetDecryptedAPIKeyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.GetIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetIPSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetIPSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetLoggingConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetManagedRuleSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
    '/#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetManagedRuleSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetManagedRuleSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetManagedRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetManagedRuleSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetMobileSdkReleaseMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease',
    '/#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetMobileSdkReleaseMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetMobileSdkReleaseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetMobileSdkRelease<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetMobileSdkReleaseMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetPermissionPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetPermissionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetPermissionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetPermissionPolicyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
    '/#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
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
      getPostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.GetRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetSampledRequestsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetSampledRequests',
    '/#X-Amz-Target=AWSWAF_20190729.GetSampledRequests',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetSampledRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetSampledRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetSampledRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetSampledRequestsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.GetWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729GetWebACLForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
    '/#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729GetWebACLForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729GetWebACLForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729GetWebACLForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729GetWebACLForResourceMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListAPIKeysMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
    '/#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListAPIKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListAPIKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListAPIKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListAPIKeysMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
    '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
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
      getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
    '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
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
      getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListIPSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListIPSets',
    '/#X-Amz-Target=AWSWAF_20190729.ListIPSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListIPSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListIPSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListIPSets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListIPSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListIPSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListLoggingConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations',
    '/#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListLoggingConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListLoggingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListLoggingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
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
      getPostXAmzTargetAWSWAF20190729ListLoggingConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListManagedRuleSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets',
    '/#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListManagedRuleSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListManagedRuleSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListManagedRuleSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListManagedRuleSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListMobileSdkReleasesMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases',
    '/#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListMobileSdkReleasesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListMobileSdkReleasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListMobileSdkReleases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListMobileSdkReleasesMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListRegexPatternSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets',
    '/#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListRegexPatternSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListRegexPatternSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListRegexPatternSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListRegexPatternSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListResourcesForWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListResourcesForWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListResourcesForWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListResourcesForWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListResourcesForWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListRuleGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
    '/#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListRuleGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListRuleGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListRuleGroupsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListTagsForResource',
    '/#X-Amz-Target=AWSWAF_20190729.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729ListWebACLsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
    '/#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729ListWebACLsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729ListWebACLsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListWebACLs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729ListWebACLs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729ListWebACLsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729PutLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729PutLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729PutLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729PutLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729PutLoggingConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions',
    '/#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729PutManagedRuleSetVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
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
      getPostXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729PutPermissionPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729PutPermissionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729PutPermissionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729PutPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729PutPermissionPolicyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.TagResource',
    '/#X-Amz-Target=AWSWAF_20190729.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729TagResourceMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UntagResource',
    '/#X-Amz-Target=AWSWAF_20190729.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729UntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729UpdateIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729UpdateIPSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729UpdateIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729UpdateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729UpdateIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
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
      getPostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729UpdateRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729UpdateRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729UpdateRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729UpdateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729UpdateRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729UpdateRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729UpdateRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729UpdateRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729UpdateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729UpdateRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20190729UpdateWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20190729UpdateWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20190729UpdateWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20190729UpdateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20190729UpdateWebACLMutationOptions<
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
