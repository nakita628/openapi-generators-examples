import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112AssociateFirewallPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.AssociateFirewallPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112AssociateSubnetsKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
    '/#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112AssociateSubnets<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112AssociateSubnetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.AssociateSubnets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112CreateFirewallKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112CreateFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112CreateFirewallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewall'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112CreateFirewallPolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112CreateFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112CreateFirewallPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.CreateFirewallPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112CreateRuleGroupKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112CreateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112CreateRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.CreateRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112CreateTLSInspectionConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.CreateTLSInspectionConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteFirewallKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DeleteFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DeleteFirewallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewall'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DeleteFirewallPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DeleteFirewallPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteResourcePolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DeleteResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DeleteResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DeleteResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteRuleGroupKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DeleteRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DeleteRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DeleteRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112DeleteTLSInspectionConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DeleteTLSInspectionConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeFirewallKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DescribeFirewall<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DescribeFirewallKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewall'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DescribeFirewallPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DescribeFirewallPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DescribeLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112DescribeLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DescribeLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeResourcePolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DescribeResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DescribeResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DescribeResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DescribeRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadata<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DescribeRuleGroupMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DescribeRuleGroupMetadata'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112DescribeTLSInspectionConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DescribeTLSInspectionConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112DisassociateSubnetsKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
    '/#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112DisassociateSubnets<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112DisassociateSubnetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.DisassociateSubnets'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112ListFirewallPoliciesKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112ListFirewallPolicies<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112ListFirewallPoliciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.ListFirewallPolicies'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112ListFirewallsKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112ListFirewalls<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112ListFirewallsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.ListFirewalls'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112ListRuleGroupsKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112ListRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112ListRuleGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.ListRuleGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112ListTLSInspectionConfigurationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.ListTLSInspectionConfigurations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112ListTagsForResourceKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource',
    '/#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112ListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112ListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112PutResourcePolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112PutResourcePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112PutResourcePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.PutResourcePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112TagResourceKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.TagResource',
    '/#X-Amz-Target=NetworkFirewall_20201112.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112TagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112TagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.TagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UntagResourceKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UntagResource',
    '/#X-Amz-Target=NetworkFirewall_20201112.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112UntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UntagResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDeleteProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDeleteProtection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateFirewallDescription<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateFirewallDescriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallDescription'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateFirewallEncryptionConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallEncryptionConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateFirewallPolicyChangeProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateFirewallPolicyChangeProtection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateLoggingConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateLoggingConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateLoggingConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateRuleGroupKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtection<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateSubnetChangeProtectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateSubnetChangeProtection'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationKey() {
  return [
    '#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
    '/#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration',
    'POST',
  ] as const
}

export function usePostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfiguration<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetNetworkFirewall20201112UpdateTLSInspectionConfigurationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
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
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=NetworkFirewall_20201112.UpdateTLSInspectionConfiguration'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
