import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetAWSWAF20190729AssociateWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.AssociateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.AssociateWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729AssociateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729AssociateWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.AssociateWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20190729CheckCapacityKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
    '/#X-Amz-Target=AWSWAF_20190729.CheckCapacity',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729CheckCapacity<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729CheckCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CheckCapacity']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CheckCapacity'].post(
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

export function getPostXAmzTargetAWSWAF20190729CreateAPIKeyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateAPIKey',
    '/#X-Amz-Target=AWSWAF_20190729.CreateAPIKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729CreateAPIKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729CreateAPIKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateAPIKey'].post(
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

export function getPostXAmzTargetAWSWAF20190729CreateIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.CreateIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729CreateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729CreateIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20190729CreateRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729CreateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729CreateRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.CreateRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729CreateRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729CreateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729CreateRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20190729CreateWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.CreateWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729CreateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729CreateWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.CreateWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.CreateWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DeleteFirewallManagerRuleGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.DeleteFirewallManagerRuleGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729DeleteIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DeleteIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DeleteIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.DeleteIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20190729DeleteLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DeleteLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DeleteLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.DeleteLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729DeletePermissionPolicyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DeletePermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DeletePermissionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.DeletePermissionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729DeleteRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DeleteRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DeleteRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.DeleteRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729DeleteRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DeleteRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DeleteRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.DeleteRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20190729DeleteWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DeleteWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.DeleteWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DeleteWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DeleteWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.DeleteWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20190729DescribeManagedRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DescribeManagedRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DescribeManagedRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.DescribeManagedRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729DisassociateWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729DisassociateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729DisassociateWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.DisassociateWebACL'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl',
    '/#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrl<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GenerateMobileSdkReleaseUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GenerateMobileSdkReleaseUrl'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetDecryptedAPIKeyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
    '/#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetDecryptedAPIKey<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetDecryptedAPIKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetDecryptedAPIKey'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.GetIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetIPSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20190729GetLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetManagedRuleSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
    '/#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetManagedRuleSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetManagedRuleSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetManagedRuleSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetMobileSdkReleaseKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease',
    '/#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetMobileSdkRelease<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetMobileSdkReleaseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetMobileSdkRelease'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetPermissionPolicyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetPermissionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetPermissionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
    '/#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetRateBasedStatementManagedKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetRateBasedStatementManagedKeys'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.GetRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20190729GetSampledRequestsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetSampledRequests',
    '/#X-Amz-Target=AWSWAF_20190729.GetSampledRequests',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetSampledRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetSampledRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetSampledRequests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetSampledRequests'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729GetWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.GetWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.GetWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20190729GetWebACLForResourceKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
    '/#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729GetWebACLForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729GetWebACLForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.GetWebACLForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListAPIKeysKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
    '/#X-Amz-Target=AWSWAF_20190729.ListAPIKeys',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListAPIKeys<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListAPIKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListAPIKeys'].post(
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

export function getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
    '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroupVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
    '/#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListAvailableManagedRuleGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListAvailableManagedRuleGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListIPSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListIPSets',
    '/#X-Amz-Target=AWSWAF_20190729.ListIPSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListIPSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListIPSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListIPSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListIPSets'].post(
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

export function getPostXAmzTargetAWSWAF20190729ListLoggingConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations',
    '/#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListLoggingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListLoggingConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListLoggingConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListManagedRuleSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets',
    '/#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListManagedRuleSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListManagedRuleSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListManagedRuleSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListMobileSdkReleasesKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases',
    '/#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListMobileSdkReleases<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListMobileSdkReleasesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListMobileSdkReleases'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListRegexPatternSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets',
    '/#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListRegexPatternSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListRegexPatternSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListRegexPatternSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListResourcesForWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListResourcesForWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListResourcesForWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListResourcesForWebACL'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListRuleGroupsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
    '/#X-Amz-Target=AWSWAF_20190729.ListRuleGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListRuleGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListRuleGroups'].post(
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

export function getPostXAmzTargetAWSWAF20190729ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListTagsForResource',
    '/#X-Amz-Target=AWSWAF_20190729.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729ListWebACLsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
    '/#X-Amz-Target=AWSWAF_20190729.ListWebACLs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729ListWebACLs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729ListWebACLsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.ListWebACLs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.ListWebACLs'].post(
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

export function getPostXAmzTargetAWSWAF20190729PutLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729PutLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729PutLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.PutLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions',
    '/#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729PutManagedRuleSetVersions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729PutManagedRuleSetVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.PutManagedRuleSetVersions'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729PutPermissionPolicyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729PutPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729PutPermissionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.PutPermissionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729TagResourceKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.TagResource',
    '/#X-Amz-Target=AWSWAF_20190729.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.TagResource'].post(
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

export function getPostXAmzTargetAWSWAF20190729UntagResourceKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UntagResource',
    '/#X-Amz-Target=AWSWAF_20190729.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UntagResource'].post(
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

export function getPostXAmzTargetAWSWAF20190729UpdateIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateIPSet',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729UpdateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729UpdateIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UpdateIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetAWSWAF20190729UpdateManagedRuleSetVersionExpiryDateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.UpdateManagedRuleSetVersionExpiryDate'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729UpdateRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729UpdateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729UpdateRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20190729.UpdateRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20190729UpdateRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729UpdateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729UpdateRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UpdateRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20190729UpdateWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20190729.UpdateWebACL',
    '/#X-Amz-Target=AWSWAF_20190729.UpdateWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20190729UpdateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20190729UpdateWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20190729.UpdateWebACL'].post(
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
