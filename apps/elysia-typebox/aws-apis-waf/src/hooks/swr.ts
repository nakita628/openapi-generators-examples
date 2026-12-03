import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetAWSWAF20150824CreateByteMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824CreateGeoMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824CreateIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateIPSet'] as const
}

export function getXAmzTargetAWSWAF20150824CreateRateBasedRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule'] as const
}

export function getXAmzTargetAWSWAF20150824CreateRegexMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824CreateRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20150824CreateRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateRule'] as const
}

export function getXAmzTargetAWSWAF20150824CreateRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20150824CreateSizeConstraintSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet'] as const
}

export function getXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824CreateWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateWebACL'] as const
}

export function getXAmzTargetAWSWAF20150824CreateWebACLMigrationStackKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack'] as const
}

export function getXAmzTargetAWSWAF20150824CreateXssMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteByteMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteGeoMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteLoggingConfigurationKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration'] as const
}

export function getXAmzTargetAWSWAF20150824DeletePermissionPolicyKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteRateBasedRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteRegexMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteRule'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteSizeConstraintSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL'] as const
}

export function getXAmzTargetAWSWAF20150824DeleteXssMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetByteMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetChangeTokenKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetChangeToken'] as const
}

export function getXAmzTargetAWSWAF20150824GetChangeTokenStatusKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus'] as const
}

export function getXAmzTargetAWSWAF20150824GetGeoMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetIPSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetLoggingConfigurationKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration'] as const
}

export function getXAmzTargetAWSWAF20150824GetPermissionPolicyKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy'] as const
}

export function getXAmzTargetAWSWAF20150824GetRateBasedRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule'] as const
}

export function getXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys'] as const
}

export function getXAmzTargetAWSWAF20150824GetRegexMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetRule'] as const
}

export function getXAmzTargetAWSWAF20150824GetRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20150824GetSampledRequestsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests'] as const
}

export function getXAmzTargetAWSWAF20150824GetSizeConstraintSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824GetWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetWebACL'] as const
}

export function getXAmzTargetAWSWAF20150824GetXssMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20150824ListByteMatchSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets'] as const
}

export function getXAmzTargetAWSWAF20150824ListGeoMatchSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets'] as const
}

export function getXAmzTargetAWSWAF20150824ListIPSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListIPSets'] as const
}

export function getXAmzTargetAWSWAF20150824ListLoggingConfigurationsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations'] as const
}

export function getXAmzTargetAWSWAF20150824ListRateBasedRulesKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules'] as const
}

export function getXAmzTargetAWSWAF20150824ListRegexMatchSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets'] as const
}

export function getXAmzTargetAWSWAF20150824ListRegexPatternSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets'] as const
}

export function getXAmzTargetAWSWAF20150824ListRuleGroupsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups'] as const
}

export function getXAmzTargetAWSWAF20150824ListRulesKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListRules'] as const
}

export function getXAmzTargetAWSWAF20150824ListSizeConstraintSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets'] as const
}

export function getXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets'] as const
}

export function getXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups'] as const
}

export function getXAmzTargetAWSWAF20150824ListTagsForResourceKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource'] as const
}

export function getXAmzTargetAWSWAF20150824ListWebACLsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListWebACLs'] as const
}

export function getXAmzTargetAWSWAF20150824ListXssMatchSetsKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets'] as const
}

export function getXAmzTargetAWSWAF20150824PutLoggingConfigurationKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration'] as const
}

export function getXAmzTargetAWSWAF20150824PutPermissionPolicyKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy'] as const
}

export function getXAmzTargetAWSWAF20150824TagResourceKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.TagResource'] as const
}

export function getXAmzTargetAWSWAF20150824UntagResourceKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UntagResource'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateByteMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateGeoMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateIPSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateRateBasedRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateRegexMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateRegexPatternSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateRuleKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateRule'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateRuleGroupKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateSizeConstraintSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateWebACLKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL'] as const
}

export function getXAmzTargetAWSWAF20150824UpdateXssMatchSetKey() {
  return ['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet'] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateByteMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateByteMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateGeoMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateGeoMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824CreateRateBasedRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateRateBasedRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateRegexMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateRegexMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRule',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateRule'].post(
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

export function getPostXAmzTargetAWSWAF20150824CreateRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20150824CreateSizeConstraintSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateSizeConstraintSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.CreateWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20150824CreateWebACLMigrationStackKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack',
    '/#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateWebACLMigrationStack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateWebACLMigrationStackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824CreateXssMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824CreateXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824CreateXssMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteByteMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteByteMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteGeoMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteGeoMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824DeleteLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeletePermissionPolicyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeletePermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeletePermissionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteRateBasedRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteRateBasedRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteRegexMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteRegexMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRule',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteRule'].post(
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

export function getPostXAmzTargetAWSWAF20150824DeleteRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20150824DeleteSizeConstraintSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteSizeConstraintSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824DeleteWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20150824DeleteXssMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824DeleteXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824DeleteXssMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetByteMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetByteMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetChangeTokenKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetChangeToken',
    '/#X-Amz-Target=AWSWAF_20150824.GetChangeToken',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetChangeToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetChangeTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetChangeToken'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetChangeTokenStatusKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus',
    '/#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetChangeTokenStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetChangeTokenStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetGeoMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetGeoMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetIPSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetPermissionPolicyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetPermissionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetRateBasedRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetRateBasedRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys',
    '/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetRegexMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetRegexMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRule',
    '/#X-Amz-Target=AWSWAF_20150824.GetRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRule'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.GetRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetSampledRequestsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetSampledRequests',
    '/#X-Amz-Target=AWSWAF_20150824.GetSampledRequests',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetSampledRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetSampledRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetSampledRequests'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetSizeConstraintSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetSizeConstraintSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824GetWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.GetWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20150824GetXssMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824GetXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824GetXssMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListByteMatchSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListByteMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListByteMatchSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListGeoMatchSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListGeoMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListGeoMatchSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets'].post(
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

export function getPostXAmzTargetAWSWAF20150824ListIPSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListIPSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListIPSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListIPSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListIPSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListIPSets'].post(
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

export function getPostXAmzTargetAWSWAF20150824ListLoggingConfigurationsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations',
    '/#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListLoggingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListLoggingConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListRateBasedRulesKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules',
    '/#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListRateBasedRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListRateBasedRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListRegexMatchSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListRegexMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListRegexMatchSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListRegexPatternSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListRegexPatternSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListRegexPatternSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListRuleGroupsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRuleGroups',
    '/#X-Amz-Target=AWSWAF_20150824.ListRuleGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListRuleGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups'].post(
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

export function getPostXAmzTargetAWSWAF20150824ListRulesKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRules',
    '/#X-Amz-Target=AWSWAF_20150824.ListRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListRules'].post(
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

export function getPostXAmzTargetAWSWAF20150824ListSizeConstraintSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListSizeConstraintSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListSizeConstraintSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups',
    '/#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListSubscribedRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListTagsForResource',
    '/#X-Amz-Target=AWSWAF_20150824.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824ListWebACLsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListWebACLs',
    '/#X-Amz-Target=AWSWAF_20150824.ListWebACLs',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListWebACLs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListWebACLsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListWebACLs'].post(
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

export function getPostXAmzTargetAWSWAF20150824ListXssMatchSetsKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824ListXssMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824ListXssMatchSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets'].post(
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

export function getPostXAmzTargetAWSWAF20150824PutLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824PutLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824PutLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824PutPermissionPolicyKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824PutPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824PutPermissionPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824TagResourceKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.TagResource',
    '/#X-Amz-Target=AWSWAF_20150824.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.TagResource'].post(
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

export function getPostXAmzTargetAWSWAF20150824UntagResourceKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UntagResource',
    '/#X-Amz-Target=AWSWAF_20150824.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UntagResource'].post(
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

export function getPostXAmzTargetAWSWAF20150824UpdateByteMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateByteMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824UpdateGeoMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateGeoMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824UpdateIPSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateIPSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateIPSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>[1]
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet'].post(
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

export function getPostXAmzTargetAWSWAF20150824UpdateRateBasedRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateRateBasedRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824UpdateRegexMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateRegexMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824UpdateRegexPatternSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateRegexPatternSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824UpdateRuleKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRule',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateRule'].post(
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

export function getPostXAmzTargetAWSWAF20150824UpdateRuleGroupKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup'].post(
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

export function getPostXAmzTargetAWSWAF20150824UpdateSizeConstraintSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateSizeConstraintSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetAWSWAF20150824UpdateWebACLKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateWebACL',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateWebACLKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL'].post(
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

export function getPostXAmzTargetAWSWAF20150824UpdateXssMatchSetKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet',
    'POST',
  ] as const
}

export function usePostXAmzTargetAWSWAF20150824UpdateXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetAWSWAF20150824UpdateXssMatchSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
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
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
