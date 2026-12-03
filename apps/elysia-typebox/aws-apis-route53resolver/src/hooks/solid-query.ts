import { createMutation, mutationOptions } from '@tanstack/solid-query'
import type { CreateMutationOptions, QueryClient } from '@tanstack/solid-query'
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

export function getPostXAmzTargetRoute53ResolverAssociateFirewallRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverAssociateFirewallRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverAssociateFirewallRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverAssociateFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateFirewallRuleGroup']['post']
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
      getPostXAmzTargetRoute53ResolverAssociateFirewallRuleGroupMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress',
    '/#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverEndpointIpAddress']['post']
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
      getPostXAmzTargetRoute53ResolverAssociateResolverEndpointIpAddressMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverQueryLogConfig']['post']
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
      getPostXAmzTargetRoute53ResolverAssociateResolverQueryLogConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverAssociateResolverRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.AssociateResolverRule',
    '/#X-Amz-Target=Route53Resolver.AssociateResolverRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverAssociateResolverRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverAssociateResolverRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.AssociateResolverRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverAssociateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.AssociateResolverRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverAssociateResolverRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverCreateFirewallDomainListMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateFirewallDomainList',
    '/#X-Amz-Target=Route53Resolver.CreateFirewallDomainList',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverCreateFirewallDomainListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverCreateFirewallDomainListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.CreateFirewallDomainList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverCreateFirewallDomainList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallDomainList']['post']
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
      getPostXAmzTargetRoute53ResolverCreateFirewallDomainListMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverCreateFirewallRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateFirewallRule',
    '/#X-Amz-Target=Route53Resolver.CreateFirewallRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverCreateFirewallRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverCreateFirewallRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.CreateFirewallRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverCreateFirewallRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverCreateFirewallRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverCreateFirewallRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverCreateFirewallRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverCreateFirewallRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverCreateFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateFirewallRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverCreateFirewallRuleGroupMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverCreateResolverEndpointMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.CreateResolverEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverCreateResolverEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverCreateResolverEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.CreateResolverEndpoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverCreateResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverCreateResolverEndpointMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverCreateResolverQueryLogConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverCreateResolverQueryLogConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverCreateResolverQueryLogConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverCreateResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverQueryLogConfig']['post']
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
      getPostXAmzTargetRoute53ResolverCreateResolverQueryLogConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverCreateResolverRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.CreateResolverRule',
    '/#X-Amz-Target=Route53Resolver.CreateResolverRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverCreateResolverRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverCreateResolverRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.CreateResolverRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverCreateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.CreateResolverRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverCreateResolverRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDeleteFirewallDomainListMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList',
    '/#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDeleteFirewallDomainListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDeleteFirewallDomainListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDeleteFirewallDomainList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallDomainList']['post']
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
      getPostXAmzTargetRoute53ResolverDeleteFirewallDomainListMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDeleteFirewallRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteFirewallRule',
    '/#X-Amz-Target=Route53Resolver.DeleteFirewallRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDeleteFirewallRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDeleteFirewallRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.DeleteFirewallRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDeleteFirewallRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverDeleteFirewallRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDeleteFirewallRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDeleteFirewallRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDeleteFirewallRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDeleteFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteFirewallRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverDeleteFirewallRuleGroupMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDeleteResolverEndpointMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDeleteResolverEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDeleteResolverEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDeleteResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverDeleteResolverEndpointMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverQueryLogConfig']['post']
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
      getPostXAmzTargetRoute53ResolverDeleteResolverQueryLogConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDeleteResolverRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DeleteResolverRule',
    '/#X-Amz-Target=Route53Resolver.DeleteResolverRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDeleteResolverRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDeleteResolverRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.DeleteResolverRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDeleteResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DeleteResolverRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverDeleteResolverRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateFirewallRuleGroup']['post']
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
      getPostXAmzTargetRoute53ResolverDisassociateFirewallRuleGroupMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverEndpointIpAddress']['post']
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
      getPostXAmzTargetRoute53ResolverDisassociateResolverEndpointIpAddressMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverQueryLogConfig']['post']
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
      getPostXAmzTargetRoute53ResolverDisassociateResolverQueryLogConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverDisassociateResolverRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
    '/#X-Amz-Target=Route53Resolver.DisassociateResolverRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverDisassociateResolverRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverDisassociateResolverRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.DisassociateResolverRule'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverDisassociateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.DisassociateResolverRule']['post']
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
      getPostXAmzTargetRoute53ResolverDisassociateResolverRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetFirewallConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallConfig',
    '/#X-Amz-Target=Route53Resolver.GetFirewallConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetFirewallConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetFirewallConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.GetFirewallConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetFirewallConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetFirewallConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetFirewallDomainListMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
    '/#X-Amz-Target=Route53Resolver.GetFirewallDomainList',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetFirewallDomainListMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetFirewallDomainListMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetFirewallDomainList'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetFirewallDomainList<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallDomainList']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetFirewallDomainListMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup',
    '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetFirewallRuleGroup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroup']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
    '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupAssociation']['post']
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
      getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupAssociationMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
    '/#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetFirewallRuleGroupPolicy']['post']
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
      getPostXAmzTargetRoute53ResolverGetFirewallRuleGroupPolicyMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverConfig',
    '/#X-Amz-Target=Route53Resolver.GetResolverConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.GetResolverConfig'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetResolverConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverDnssecConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig',
    '/#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverDnssecConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverDnssecConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverDnssecConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverDnssecConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetResolverDnssecConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverEndpointMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.GetResolverEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetResolverEndpoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetResolverEndpointMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig',
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverQueryLogConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfig']['post']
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
      getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigAssociation']['post']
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
      getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigAssociationMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
    '/#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverQueryLogConfigPolicy']['post']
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
      getPostXAmzTargetRoute53ResolverGetResolverQueryLogConfigPolicyMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverRule',
    '/#X-Amz-Target=Route53Resolver.GetResolverRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.GetResolverRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetResolverRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverRuleAssociationMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation',
    '/#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverRuleAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverRuleAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverRuleAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRuleAssociation']['post']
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
      getPostXAmzTargetRoute53ResolverGetResolverRuleAssociationMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverGetResolverRulePolicyMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
    '/#X-Amz-Target=Route53Resolver.GetResolverRulePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverGetResolverRulePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverGetResolverRulePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.GetResolverRulePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverGetResolverRulePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.GetResolverRulePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverGetResolverRulePolicyMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverImportFirewallDomainsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ImportFirewallDomains',
    '/#X-Amz-Target=Route53Resolver.ImportFirewallDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverImportFirewallDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverImportFirewallDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ImportFirewallDomains'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverImportFirewallDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ImportFirewallDomains']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverImportFirewallDomainsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListFirewallConfigsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallConfigs',
    '/#X-Amz-Target=Route53Resolver.ListFirewallConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListFirewallConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListFirewallConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListFirewallConfigs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListFirewallConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallConfigs']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListFirewallConfigsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListFirewallDomainListsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
    '/#X-Amz-Target=Route53Resolver.ListFirewallDomainLists',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListFirewallDomainListsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListFirewallDomainListsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListFirewallDomainLists'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListFirewallDomainLists<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomainLists']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListFirewallDomainListsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListFirewallDomainsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallDomains',
    '/#X-Amz-Target=Route53Resolver.ListFirewallDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListFirewallDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListFirewallDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListFirewallDomains'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListFirewallDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallDomains']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListFirewallDomainsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
    '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroupAssociations']['post']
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
      getPostXAmzTargetRoute53ResolverListFirewallRuleGroupAssociationsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListFirewallRuleGroupsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups',
    '/#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListFirewallRuleGroupsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListFirewallRuleGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListFirewallRuleGroups<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRuleGroups']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListFirewallRuleGroupsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListFirewallRulesMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListFirewallRules',
    '/#X-Amz-Target=Route53Resolver.ListFirewallRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListFirewallRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListFirewallRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.ListFirewallRules'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListFirewallRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListFirewallRules']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListFirewallRulesMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverConfigsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverConfigs',
    '/#X-Amz-Target=Route53Resolver.ListResolverConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListResolverConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListResolverConfigs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverConfigs']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListResolverConfigsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverDnssecConfigsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
    '/#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverDnssecConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListResolverDnssecConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverDnssecConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverDnssecConfigs']['post']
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
      getPostXAmzTargetRoute53ResolverListResolverDnssecConfigsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverEndpointIpAddressesMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    '/#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverEndpointIpAddressesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListResolverEndpointIpAddressesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverEndpointIpAddresses<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpointIpAddresses']['post']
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
      getPostXAmzTargetRoute53ResolverListResolverEndpointIpAddressesMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverEndpointsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverEndpoints',
    '/#X-Amz-Target=Route53Resolver.ListResolverEndpoints',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverEndpointsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListResolverEndpointsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListResolverEndpoints'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverEndpoints<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverEndpoints']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListResolverEndpointsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
    '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigAssociations']['post']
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
      getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigAssociationsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs',
    '/#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverQueryLogConfigs<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverQueryLogConfigs']['post']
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
      getPostXAmzTargetRoute53ResolverListResolverQueryLogConfigsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverRuleAssociationsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
    '/#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverRuleAssociationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListResolverRuleAssociationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverRuleAssociations<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRuleAssociations']['post']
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
      getPostXAmzTargetRoute53ResolverListResolverRuleAssociationsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListResolverRulesMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListResolverRules',
    '/#X-Amz-Target=Route53Resolver.ListResolverRules',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListResolverRulesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListResolverRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.ListResolverRules'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListResolverRules<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListResolverRules']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListResolverRulesMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverListTagsForResourceMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.ListTagsForResource',
    '/#X-Amz-Target=Route53Resolver.ListTagsForResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverListTagsForResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverListTagsForResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.ListTagsForResource'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverListTagsForResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.ListTagsForResource']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverListTagsForResourceMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
    '/#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutFirewallRuleGroupPolicy']['post']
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
      getPostXAmzTargetRoute53ResolverPutFirewallRuleGroupPolicyMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
    '/#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverQueryLogConfigPolicy']['post']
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
      getPostXAmzTargetRoute53ResolverPutResolverQueryLogConfigPolicyMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverPutResolverRulePolicyMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
    '/#X-Amz-Target=Route53Resolver.PutResolverRulePolicy',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverPutResolverRulePolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverPutResolverRulePolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.PutResolverRulePolicy'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverPutResolverRulePolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.PutResolverRulePolicy']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverPutResolverRulePolicyMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverTagResourceMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.TagResource',
    '/#X-Amz-Target=Route53Resolver.TagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverTagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverTagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.TagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverTagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.TagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverTagResourceMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUntagResourceMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UntagResource',
    '/#X-Amz-Target=Route53Resolver.UntagResource',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUntagResourceMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>[0]
      options: Parameters<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUntagResourceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.UntagResource'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUntagResource<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>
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
              ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UntagResource']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverUntagResourceMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateFirewallConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateFirewallConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateFirewallConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.UpdateFirewallConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateFirewallConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverUpdateFirewallConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateFirewallDomainsMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallDomains',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateFirewallDomainsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateFirewallDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.UpdateFirewallDomains'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateFirewallDomains<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallDomains']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverUpdateFirewallDomainsMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateFirewallRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallRule',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateFirewallRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateFirewallRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.UpdateFirewallRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateFirewallRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverUpdateFirewallRuleMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
    '/#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociation<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateFirewallRuleGroupAssociation']['post']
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
      getPostXAmzTargetRoute53ResolverUpdateFirewallRuleGroupAssociationMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateResolverConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateResolverConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.UpdateResolverConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateResolverConfig<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverConfig']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverUpdateResolverConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateResolverDnssecConfigMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverDnssecConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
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
          (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateResolverDnssecConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateResolverDnssecConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverDnssecConfig']['post']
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
      getPostXAmzTargetRoute53ResolverUpdateResolverDnssecConfigMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateResolverEndpointMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverEndpointMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateResolverEndpointMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client[
        '#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateResolverEndpoint<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverEndpoint']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverUpdateResolverEndpointMutationOptions<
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

export function getPostXAmzTargetRoute53ResolverUpdateResolverRuleMutationKey() {
  return [
    '#X-Amz-Target=Route53Resolver.UpdateResolverRule',
    '/#X-Amz-Target=Route53Resolver.UpdateResolverRule',
    'POST',
  ] as const
}

export function getPostXAmzTargetRoute53ResolverUpdateResolverRuleMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
      >[0]
      options: Parameters<
        (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostXAmzTargetRoute53ResolverUpdateResolverRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#X-Amz-Target=Route53Resolver.UpdateResolverRule'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostXAmzTargetRoute53ResolverUpdateResolverRule<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']>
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
                (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
            >[0]
            options: Parameters<
              (typeof client)['#X-Amz-Target=Route53Resolver.UpdateResolverRule']['post']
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
    const mutationDefaults = getPostXAmzTargetRoute53ResolverUpdateResolverRuleMutationOptions<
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
