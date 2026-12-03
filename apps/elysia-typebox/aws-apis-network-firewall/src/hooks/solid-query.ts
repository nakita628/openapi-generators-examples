import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112AssociateSubnetsKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets'] as const
}

export function getXAmzTargetNetworkFirewall20201112CreateFirewallKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall'] as const
}

export function getXAmzTargetNetworkFirewall20201112CreateFirewallPolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112CreateRuleGroupKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup'] as const
}

export function getXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration'] as const
}

export function getXAmzTargetNetworkFirewall20201112DeleteFirewallKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall'] as const
}

export function getXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112DeleteResourcePolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112DeleteRuleGroupKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup'] as const
}

export function getXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration'] as const
}

export function getXAmzTargetNetworkFirewall20201112DescribeFirewallKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall'] as const
}

export function getXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration'] as const
}

export function getXAmzTargetNetworkFirewall20201112DescribeResourcePolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112DescribeRuleGroupKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup'] as const
}

export function getXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata'] as const
}

export function getXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration'] as const
}

export function getXAmzTargetNetworkFirewall20201112DisassociateSubnetsKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets'] as const
}

export function getXAmzTargetNetworkFirewall20201112ListFirewallPoliciesKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies'] as const
}

export function getXAmzTargetNetworkFirewall20201112ListFirewallsKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls'] as const
}

export function getXAmzTargetNetworkFirewall20201112ListRuleGroupsKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups'] as const
}

export function getXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations'] as const
}

export function getXAmzTargetNetworkFirewall20201112ListTagsForResourceKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource'] as const
}

export function getXAmzTargetNetworkFirewall20201112PutResourcePolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112TagResourceKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.TagResource'] as const
}

export function getXAmzTargetNetworkFirewall20201112UntagResourceKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UntagResource'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateRuleGroupKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection'] as const
}

export function getXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationKey() {
  return ['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration'] as const
}

export function getPostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112AssociateSubnetsMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
    '/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112AssociateSubnetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112AssociateSubnetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112AssociateSubnets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112AssociateSubnetsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112CreateFirewallMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112CreateFirewallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112CreateFirewallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112CreateFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112CreateFirewallMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112CreateFirewallPolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112CreateFirewallPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112CreateFirewallPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112CreateFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112CreateFirewallPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112CreateRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112CreateRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112CreateRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112CreateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112CreateRuleGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteFirewallMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteFirewallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DeleteFirewallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DeleteFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112DeleteFirewallMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DeleteResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DeleteResourcePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DeleteRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DeleteRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112DeleteRuleGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeFirewallMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeFirewallMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DescribeFirewallMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DescribeFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DescribeFirewallMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DescribeResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DescribeResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DescribeResourcePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DescribeRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112DisassociateSubnetsMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
    '/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112DisassociateSubnetsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112DisassociateSubnetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112DisassociateSubnets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112DisassociateSubnetsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112ListFirewallPoliciesMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112ListFirewallPoliciesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112ListFirewallPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112ListFirewallPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112ListFirewallPoliciesMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112ListFirewallsMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112ListFirewallsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112ListFirewallsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112ListFirewalls<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112ListFirewallsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112ListRuleGroupsMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112ListRuleGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112ListRuleGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112ListRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112ListRuleGroupsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112ListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112ListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112ListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112ListTagsForResourceMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112PutResourcePolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112PutResourcePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112PutResourcePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112PutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112PutResourcePolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112TagResourceMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.TagResource',
    '/#X-Amz-Target=NetworkFirewall_20201112.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112TagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112TagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.TagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112TagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UntagResourceMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UntagResource',
    '/#X-Amz-Target=NetworkFirewall_20201112.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112UntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UntagResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112UntagResourceMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateFirewallDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112UpdateRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']>
    >['error'],
    null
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostXAmzTargetNetworkFirewall20201112UpdateRuleGroupMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationMutationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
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
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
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
                (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
            >[1]
          },
          TOnMutateResult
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
      getPostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
