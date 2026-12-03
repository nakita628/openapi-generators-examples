import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetAWSWAF20150824CreateByteMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateByteMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateByteMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateByteMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateByteMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateGeoMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateGeoMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateGeoMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateGeoMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateGeoMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateIPSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateRateBasedRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateRateBasedRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateRateBasedRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRateBasedRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateRateBasedRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateRegexMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateRegexMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateRegexMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateRegexMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRule',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateSizeConstraintSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateSizeConstraintSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateSizeConstraintSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSizeConstraintSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateSizeConstraintSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateSqlInjectionMatchSet']['post']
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
      getPostXAmzTargetAWSWAF20150824CreateSqlInjectionMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.CreateWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateWebACLMigrationStackMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack',
    '/#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateWebACLMigrationStackMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateWebACLMigrationStackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateWebACLMigrationStack<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateWebACLMigrationStack']['post']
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
      getPostXAmzTargetAWSWAF20150824CreateWebACLMigrationStackMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824CreateXssMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824CreateXssMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824CreateXssMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824CreateXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.CreateXssMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824CreateXssMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteByteMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteByteMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteByteMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteByteMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteByteMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteGeoMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteGeoMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteGeoMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteGeoMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteGeoMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteIPSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteLoggingConfiguration']['post']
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
      getPostXAmzTargetAWSWAF20150824DeleteLoggingConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeletePermissionPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeletePermissionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeletePermissionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeletePermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeletePermissionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeletePermissionPolicyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteRateBasedRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteRateBasedRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteRateBasedRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRateBasedRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteRateBasedRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteRegexMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteRegexMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteRegexMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteRegexMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRule',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteSizeConstraintSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteSizeConstraintSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteSizeConstraintSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSizeConstraintSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteSizeConstraintSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteSqlInjectionMatchSet']['post']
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
      getPostXAmzTargetAWSWAF20150824DeleteSqlInjectionMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824DeleteXssMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824DeleteXssMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824DeleteXssMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824DeleteXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.DeleteXssMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824DeleteXssMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetByteMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetByteMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetByteMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetByteMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetByteMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetChangeTokenMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetChangeToken',
    '/#X-Amz-Target=AWSWAF_20150824.GetChangeToken',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetChangeTokenMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetChangeTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetChangeToken'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetChangeToken<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeToken']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetChangeTokenMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetChangeTokenStatusMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus',
    '/#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetChangeTokenStatusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetChangeTokenStatusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetChangeTokenStatus<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetChangeTokenStatus']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetChangeTokenStatusMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetGeoMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetGeoMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetGeoMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetGeoMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetGeoMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetIPSetMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetIPSet<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetLoggingConfiguration']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetLoggingConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetPermissionPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetPermissionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetPermissionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetPermissionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetPermissionPolicyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetRateBasedRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetRateBasedRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetRateBasedRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetRateBasedRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys',
    '/#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRateBasedRuleManagedKeys']['post']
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
      getPostXAmzTargetAWSWAF20150824GetRateBasedRuleManagedKeysMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetRegexMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetRegexMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetRegexMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetRegexMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRule',
    '/#X-Amz-Target=AWSWAF_20150824.GetRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[0]
            options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRule']['post']>[1]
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.GetRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetSampledRequestsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetSampledRequests',
    '/#X-Amz-Target=AWSWAF_20150824.GetSampledRequests',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetSampledRequestsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetSampledRequestsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetSampledRequests<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSampledRequests']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetSampledRequestsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetSizeConstraintSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetSizeConstraintSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetSizeConstraintSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSizeConstraintSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetSizeConstraintSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetSqlInjectionMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetSqlInjectionMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.GetWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824GetXssMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824GetXssMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824GetXssMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824GetXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.GetXssMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824GetXssMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListActivatedRulesInRuleGroup']['post']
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
      getPostXAmzTargetAWSWAF20150824ListActivatedRulesInRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListByteMatchSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListByteMatchSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListByteMatchSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListByteMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListByteMatchSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListByteMatchSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListGeoMatchSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListGeoMatchSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListGeoMatchSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListGeoMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListGeoMatchSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListGeoMatchSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListIPSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListIPSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListIPSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListIPSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListIPSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListIPSets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListIPSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListIPSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListIPSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListLoggingConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations',
    '/#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListLoggingConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListLoggingConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListLoggingConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListLoggingConfigurations']['post']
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
      getPostXAmzTargetAWSWAF20150824ListLoggingConfigurationsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListRateBasedRulesMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules',
    '/#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListRateBasedRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListRateBasedRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListRateBasedRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRateBasedRules']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListRateBasedRulesMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListRegexMatchSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListRegexMatchSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListRegexMatchSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListRegexMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexMatchSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListRegexMatchSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListRegexPatternSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListRegexPatternSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListRegexPatternSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListRegexPatternSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRegexPatternSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListRegexPatternSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListRuleGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRuleGroups',
    '/#X-Amz-Target=AWSWAF_20150824.ListRuleGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListRuleGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListRuleGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRuleGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListRuleGroupsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListRulesMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListRules',
    '/#X-Amz-Target=AWSWAF_20150824.ListRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListRules'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>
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
            Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListRules']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListRulesMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListSizeConstraintSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListSizeConstraintSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListSizeConstraintSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListSizeConstraintSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSizeConstraintSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListSizeConstraintSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSqlInjectionMatchSets']['post']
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
      getPostXAmzTargetAWSWAF20150824ListSqlInjectionMatchSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups',
    '/#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListSubscribedRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListSubscribedRuleGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListSubscribedRuleGroupsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListTagsForResource',
    '/#X-Amz-Target=AWSWAF_20150824.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListWebACLsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListWebACLs',
    '/#X-Amz-Target=AWSWAF_20150824.ListWebACLs',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListWebACLsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListWebACLsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListWebACLs'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListWebACLs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListWebACLs']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListWebACLsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824ListXssMatchSetsMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets',
    '/#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824ListXssMatchSetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824ListXssMatchSetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824ListXssMatchSets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.ListXssMatchSets']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824ListXssMatchSetsMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824PutLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration',
    '/#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824PutLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824PutLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824PutLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutLoggingConfiguration']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824PutLoggingConfigurationMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824PutPermissionPolicyMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy',
    '/#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824PutPermissionPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824PutPermissionPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824PutPermissionPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.PutPermissionPolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824PutPermissionPolicyMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824TagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.TagResource',
    '/#X-Amz-Target=AWSWAF_20150824.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824TagResourceMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UntagResource',
    '/#X-Amz-Target=AWSWAF_20150824.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UntagResourceMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateByteMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateByteMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateByteMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateByteMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateByteMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateByteMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateGeoMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateGeoMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateGeoMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateGeoMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateGeoMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateGeoMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateIPSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateIPSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateIPSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateIPSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateIPSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateIPSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateIPSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateIPSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateRateBasedRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateRateBasedRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateRateBasedRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateRateBasedRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRateBasedRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateRateBasedRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateRegexMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateRegexMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateRegexMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateRegexMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateRegexMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateRegexPatternSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateRegexPatternSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateRegexPatternSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateRegexPatternSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRegexPatternSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateRegexPatternSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateRuleMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRule',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']>[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRule']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateRuleMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateRuleGroupMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateSizeConstraintSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateSizeConstraintSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateSizeConstraintSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateSizeConstraintSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']>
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSizeConstraintSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateSizeConstraintSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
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
          (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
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
                (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateSqlInjectionMatchSet']['post']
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
      getPostXAmzTargetAWSWAF20150824UpdateSqlInjectionMatchSetMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateWebACLMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateWebACL',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateWebACL',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateWebACLMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateWebACLMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateWebACL<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateWebACL']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateWebACLMutationOptions<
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

export function getPostXAmzTargetAWSWAF20150824UpdateXssMatchSetMutationKey() {
  return [
    '#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet',
    '/#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet',
    'POST',
  ] as const
}

export function getPostXAmzTargetAWSWAF20150824UpdateXssMatchSetMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetAWSWAF20150824UpdateXssMatchSetMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetAWSWAF20150824UpdateXssMatchSet<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=AWSWAF_20150824.UpdateXssMatchSet']['post']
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
    const mutationDefaults = getPostXAmzTargetAWSWAF20150824UpdateXssMatchSetMutationOptions<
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
