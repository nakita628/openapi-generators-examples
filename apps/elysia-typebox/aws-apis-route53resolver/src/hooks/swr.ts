import type { Key } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getXAmzTargetRoute53ResolverAssociateFirewallRuleGroupKey() {
  return ['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup'] as const
}

export function getXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressKey() {
  return ['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress'] as const
}

export function getXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig'] as const
}

export function getXAmzTargetRoute53ResolverAssociateResolverRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.AssociateResolverRule'] as const
}

export function getXAmzTargetRoute53ResolverCreateFirewallDomainListKey() {
  return ['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList'] as const
}

export function getXAmzTargetRoute53ResolverCreateFirewallRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.CreateFirewallRule'] as const
}

export function getXAmzTargetRoute53ResolverCreateFirewallRuleGroupKey() {
  return ['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup'] as const
}

export function getXAmzTargetRoute53ResolverCreateResolverEndpointKey() {
  return ['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint'] as const
}

export function getXAmzTargetRoute53ResolverCreateResolverQueryLogConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig'] as const
}

export function getXAmzTargetRoute53ResolverCreateResolverRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.CreateResolverRule'] as const
}

export function getXAmzTargetRoute53ResolverDeleteFirewallDomainListKey() {
  return ['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList'] as const
}

export function getXAmzTargetRoute53ResolverDeleteFirewallRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.DeleteFirewallRule'] as const
}

export function getXAmzTargetRoute53ResolverDeleteFirewallRuleGroupKey() {
  return ['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup'] as const
}

export function getXAmzTargetRoute53ResolverDeleteResolverEndpointKey() {
  return ['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint'] as const
}

export function getXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig'] as const
}

export function getXAmzTargetRoute53ResolverDeleteResolverRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.DeleteResolverRule'] as const
}

export function getXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupKey() {
  return ['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup'] as const
}

export function getXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressKey() {
  return ['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress'] as const
}

export function getXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig'] as const
}

export function getXAmzTargetRoute53ResolverDisassociateResolverRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.DisassociateResolverRule'] as const
}

export function getXAmzTargetRoute53ResolverGetFirewallConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.GetFirewallConfig'] as const
}

export function getXAmzTargetRoute53ResolverGetFirewallDomainListKey() {
  return ['#X-Amz-Target=Route53Resolver.GetFirewallDomainList'] as const
}

export function getXAmzTargetRoute53ResolverGetFirewallRuleGroupKey() {
  return ['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup'] as const
}

export function getXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationKey() {
  return ['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation'] as const
}

export function getXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyKey() {
  return ['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverConfig'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverDnssecConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverEndpointKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverEndpoint'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverQueryLogConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverRule'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverRuleAssociationKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation'] as const
}

export function getXAmzTargetRoute53ResolverGetResolverRulePolicyKey() {
  return ['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy'] as const
}

export function getXAmzTargetRoute53ResolverImportFirewallDomainsKey() {
  return ['#X-Amz-Target=Route53Resolver.ImportFirewallDomains'] as const
}

export function getXAmzTargetRoute53ResolverListFirewallConfigsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListFirewallConfigs'] as const
}

export function getXAmzTargetRoute53ResolverListFirewallDomainListsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists'] as const
}

export function getXAmzTargetRoute53ResolverListFirewallDomainsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListFirewallDomains'] as const
}

export function getXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations'] as const
}

export function getXAmzTargetRoute53ResolverListFirewallRuleGroupsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups'] as const
}

export function getXAmzTargetRoute53ResolverListFirewallRulesKey() {
  return ['#X-Amz-Target=Route53Resolver.ListFirewallRules'] as const
}

export function getXAmzTargetRoute53ResolverListResolverConfigsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverConfigs'] as const
}

export function getXAmzTargetRoute53ResolverListResolverDnssecConfigsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs'] as const
}

export function getXAmzTargetRoute53ResolverListResolverEndpointIpAddressesKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses'] as const
}

export function getXAmzTargetRoute53ResolverListResolverEndpointsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverEndpoints'] as const
}

export function getXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations'] as const
}

export function getXAmzTargetRoute53ResolverListResolverQueryLogConfigsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs'] as const
}

export function getXAmzTargetRoute53ResolverListResolverRuleAssociationsKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations'] as const
}

export function getXAmzTargetRoute53ResolverListResolverRulesKey() {
  return ['#X-Amz-Target=Route53Resolver.ListResolverRules'] as const
}

export function getXAmzTargetRoute53ResolverListTagsForResourceKey() {
  return ['#X-Amz-Target=Route53Resolver.ListTagsForResource'] as const
}

export function getXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyKey() {
  return ['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy'] as const
}

export function getXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyKey() {
  return ['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy'] as const
}

export function getXAmzTargetRoute53ResolverPutResolverRulePolicyKey() {
  return ['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy'] as const
}

export function getXAmzTargetRoute53ResolverTagResourceKey() {
  return ['#X-Amz-Target=Route53Resolver.TagResource'] as const
}

export function getXAmzTargetRoute53ResolverUntagResourceKey() {
  return ['#X-Amz-Target=Route53Resolver.UntagResource'] as const
}

export function getXAmzTargetRoute53ResolverUpdateFirewallConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig'] as const
}

export function getXAmzTargetRoute53ResolverUpdateFirewallDomainsKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains'] as const
}

export function getXAmzTargetRoute53ResolverUpdateFirewallRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateFirewallRule'] as const
}

export function getXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation'] as const
}

export function getXAmzTargetRoute53ResolverUpdateResolverConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateResolverConfig'] as const
}

export function getXAmzTargetRoute53ResolverUpdateResolverDnssecConfigKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig'] as const
}

export function getXAmzTargetRoute53ResolverUpdateResolverEndpointKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint'] as const
}

export function getXAmzTargetRoute53ResolverUpdateResolverRuleKey() {
  return ['#X-Amz-Target=Route53Resolver.UpdateResolverRule'] as const
}

export function getPostXAmzTargetRoute53ResolverAssociateFirewallRuleGroupKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverAssociateFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverAssociateFirewallRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress',
    '/#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverAssociateResolverRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateResolverRule',
    '/#X-Amz-Target=Route53Resolver.AssociateResolverRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverAssociateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverAssociateResolverRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.AssociateResolverRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverCreateFirewallDomainListKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateFirewallDomainList',
    '/#X-Amz-Target=Route53Resolver.CreateFirewallDomainList',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverCreateFirewallDomainList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverCreateFirewallDomainListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.CreateFirewallDomainList'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverCreateFirewallRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateFirewallRule',
    '/#X-Amz-Target=Route53Resolver.CreateFirewallRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverCreateFirewallRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverCreateFirewallRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.CreateFirewallRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverCreateFirewallRuleGroupKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverCreateFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverCreateFirewallRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverCreateResolverEndpointKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.CreateResolverEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverCreateResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverCreateResolverEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.CreateResolverEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverCreateResolverQueryLogConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverCreateResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverCreateResolverQueryLogConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverCreateResolverRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateResolverRule',
    '/#X-Amz-Target=Route53Resolver.CreateResolverRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverCreateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverCreateResolverRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.CreateResolverRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDeleteFirewallDomainListKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList',
    '/#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDeleteFirewallDomainList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDeleteFirewallDomainListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDeleteFirewallRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteFirewallRule',
    '/#X-Amz-Target=Route53Resolver.DeleteFirewallRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDeleteFirewallRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDeleteFirewallRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DeleteFirewallRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDeleteFirewallRuleGroupKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDeleteFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDeleteFirewallRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDeleteResolverEndpointKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDeleteResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDeleteResolverEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDeleteResolverRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteResolverRule',
    '/#X-Amz-Target=Route53Resolver.DeleteResolverRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDeleteResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDeleteResolverRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DeleteResolverRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverDisassociateResolverRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverDisassociateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverDisassociateResolverRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.DisassociateResolverRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetFirewallConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallConfig',
    '/#X-Amz-Target=Route53Resolver.GetFirewallConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetFirewallConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetFirewallConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetFirewallConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetFirewallDomainListKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
    '/#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetFirewallDomainList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetFirewallDomainListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetFirewallDomainList'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
    '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
    '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverConfig',
    '/#X-Amz-Target=Route53Resolver.GetResolverConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverDnssecConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig',
    '/#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverDnssecConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverDnssecConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverEndpointKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.GetResolverEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverRule',
    '/#X-Amz-Target=Route53Resolver.GetResolverRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Route53Resolver.GetResolverRule'].post(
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

export function getPostXAmzTargetRoute53ResolverGetResolverRuleAssociationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation',
    '/#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverRuleAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverRuleAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverGetResolverRulePolicyKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
    '/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverGetResolverRulePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverGetResolverRulePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.GetResolverRulePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverImportFirewallDomainsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ImportFirewallDomains',
    '/#X-Amz-Target=Route53Resolver.ImportFirewallDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverImportFirewallDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverImportFirewallDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ImportFirewallDomains'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListFirewallConfigsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallConfigs',
    '/#X-Amz-Target=Route53Resolver.ListFirewallConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListFirewallConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListFirewallConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListFirewallConfigs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListFirewallDomainListsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
    '/#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListFirewallDomainLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListFirewallDomainListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListFirewallDomainLists'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListFirewallDomainsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallDomains',
    '/#X-Amz-Target=Route53Resolver.ListFirewallDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListFirewallDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListFirewallDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListFirewallDomains'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
    '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListFirewallRuleGroupsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups',
    '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListFirewallRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListFirewallRuleGroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListFirewallRulesKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallRules',
    '/#X-Amz-Target=Route53Resolver.ListFirewallRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListFirewallRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListFirewallRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverConfigsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverConfigs',
    '/#X-Amz-Target=Route53Resolver.ListResolverConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListResolverConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverConfigs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverDnssecConfigsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
    '/#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverDnssecConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListResolverDnssecConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverEndpointIpAddressesKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverEndpointIpAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListResolverEndpointIpAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverEndpointsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverEndpoints',
    '/#X-Amz-Target=Route53Resolver.ListResolverEndpoints',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListResolverEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverEndpoints'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
    '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs',
    '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverQueryLogConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverRuleAssociationsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
    '/#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverRuleAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListResolverRuleAssociationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListResolverRulesKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverRules',
    '/#X-Amz-Target=Route53Resolver.ListResolverRules',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListResolverRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListResolverRulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListResolverRules'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverListTagsForResourceKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListTagsForResource',
    '/#X-Amz-Target=Route53Resolver.ListTagsForResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverListTagsForResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.ListTagsForResource'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyKey() {
  return [
    '#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
    '/#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyKey() {
  return [
    '#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
    '/#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverPutResolverRulePolicyKey() {
  return [
    '#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
    '/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverPutResolverRulePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverPutResolverRulePolicyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.PutResolverRulePolicy'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverTagResourceKey() {
  return [
    '#X-Amz-Target=Route53Resolver.TagResource',
    '/#X-Amz-Target=Route53Resolver.TagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverTagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>[0]
        options: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Route53Resolver.TagResource'].post(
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

export function getPostXAmzTargetRoute53ResolverUntagResourceKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UntagResource',
    '/#X-Amz-Target=Route53Resolver.UntagResource',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUntagResourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['#X-Amz-Target=Route53Resolver.UntagResource'].post(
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

export function getPostXAmzTargetRoute53ResolverUpdateFirewallConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateFirewallConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUpdateFirewallConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateFirewallConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverUpdateFirewallDomainsKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateFirewallDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUpdateFirewallDomainsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateFirewallDomains'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverUpdateFirewallRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallRule',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateFirewallRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUpdateFirewallRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateFirewallRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateResolverConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUpdateResolverConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateResolverConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverDnssecConfigKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateResolverDnssecConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUpdateResolverDnssecConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverEndpointKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUpdateResolverEndpointKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverRuleKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverRule',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverRule',
    'POST',
  ] as const
}

export function usePostXAmzTargetRoute53ResolverUpdateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostXAmzTargetRoute53ResolverUpdateResolverRuleKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
        >[0]
        options: Parameters<
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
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
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client[
          '#X-Amz-Target=Route53Resolver.UpdateResolverRule'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
