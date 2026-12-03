import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
import { client } from '../lib'

export function getActionAddTagsKey() {
  return ['#Action=AddTags'] as const
}

export function getActionApplySecurityGroupsToLoadBalancerKey() {
  return ['#Action=ApplySecurityGroupsToLoadBalancer'] as const
}

export function getActionAttachLoadBalancerToSubnetsKey() {
  return ['#Action=AttachLoadBalancerToSubnets'] as const
}

export function getActionConfigureHealthCheckKey() {
  return ['#Action=ConfigureHealthCheck'] as const
}

export function getActionCreateAppCookieStickinessPolicyKey() {
  return ['#Action=CreateAppCookieStickinessPolicy'] as const
}

export function getActionCreateLBCookieStickinessPolicyKey() {
  return ['#Action=CreateLBCookieStickinessPolicy'] as const
}

export function getActionCreateLoadBalancerKey() {
  return ['#Action=CreateLoadBalancer'] as const
}

export function getActionCreateLoadBalancerListenersKey() {
  return ['#Action=CreateLoadBalancerListeners'] as const
}

export function getActionCreateLoadBalancerPolicyKey() {
  return ['#Action=CreateLoadBalancerPolicy'] as const
}

export function getActionDeleteLoadBalancerKey() {
  return ['#Action=DeleteLoadBalancer'] as const
}

export function getActionDeleteLoadBalancerListenersKey() {
  return ['#Action=DeleteLoadBalancerListeners'] as const
}

export function getActionDeleteLoadBalancerPolicyKey() {
  return ['#Action=DeleteLoadBalancerPolicy'] as const
}

export function getActionDeregisterInstancesFromLoadBalancerKey() {
  return ['#Action=DeregisterInstancesFromLoadBalancer'] as const
}

export function getActionDescribeAccountLimitsKey() {
  return ['#Action=DescribeAccountLimits'] as const
}

export function getActionDescribeInstanceHealthKey() {
  return ['#Action=DescribeInstanceHealth'] as const
}

export function getActionDescribeLoadBalancerAttributesKey() {
  return ['#Action=DescribeLoadBalancerAttributes'] as const
}

export function getActionDescribeLoadBalancerPoliciesKey() {
  return ['#Action=DescribeLoadBalancerPolicies'] as const
}

export function getActionDescribeLoadBalancerPolicyTypesKey() {
  return ['#Action=DescribeLoadBalancerPolicyTypes'] as const
}

export function getActionDescribeLoadBalancersKey() {
  return ['#Action=DescribeLoadBalancers'] as const
}

export function getActionDescribeTagsKey() {
  return ['#Action=DescribeTags'] as const
}

export function getActionDetachLoadBalancerFromSubnetsKey() {
  return ['#Action=DetachLoadBalancerFromSubnets'] as const
}

export function getActionDisableAvailabilityZonesForLoadBalancerKey() {
  return ['#Action=DisableAvailabilityZonesForLoadBalancer'] as const
}

export function getActionEnableAvailabilityZonesForLoadBalancerKey() {
  return ['#Action=EnableAvailabilityZonesForLoadBalancer'] as const
}

export function getActionModifyLoadBalancerAttributesKey() {
  return ['#Action=ModifyLoadBalancerAttributes'] as const
}

export function getActionRegisterInstancesWithLoadBalancerKey() {
  return ['#Action=RegisterInstancesWithLoadBalancer'] as const
}

export function getActionRemoveTagsKey() {
  return ['#Action=RemoveTags'] as const
}

export function getActionSetLoadBalancerListenerSSLCertificateKey() {
  return ['#Action=SetLoadBalancerListenerSSLCertificate'] as const
}

export function getActionSetLoadBalancerPoliciesForBackendServerKey() {
  return ['#Action=SetLoadBalancerPoliciesForBackendServer'] as const
}

export function getActionSetLoadBalancerPoliciesOfListenerKey() {
  return ['#Action=SetLoadBalancerPoliciesOfListener'] as const
}

export function getActionAddTagsQueryKey(
  options: Parameters<(typeof client)['#Action=AddTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddTags', '/#Action=AddTags', keyArgs] as const
}

export function getActionAddTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['#Action=AddTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddTagsQueryKey>
  >({
    queryKey: getActionAddTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionAddTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddTags']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionAddTagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionAddTagsMutationKey() {
  return ['#Action=AddTags', '/#Action=AddTags', 'POST'] as const
}

export function getPostActionAddTagsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionAddTags<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AddTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=AddTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionAddTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionApplySecurityGroupsToLoadBalancerQueryKey(
  options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ApplySecurityGroupsToLoadBalancer',
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    keyArgs,
  ] as const
}

export function getActionApplySecurityGroupsToLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionApplySecurityGroupsToLoadBalancerQueryKey>
  >({
    queryKey: getActionApplySecurityGroupsToLoadBalancerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ApplySecurityGroupsToLoadBalancer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionApplySecurityGroupsToLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionApplySecurityGroupsToLoadBalancerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionApplySecurityGroupsToLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionApplySecurityGroupsToLoadBalancerMutationKey() {
  return [
    '#Action=ApplySecurityGroupsToLoadBalancer',
    '/#Action=ApplySecurityGroupsToLoadBalancer',
    'POST',
  ] as const
}

export function getPostActionApplySecurityGroupsToLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionApplySecurityGroupsToLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ApplySecurityGroupsToLoadBalancer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionApplySecurityGroupsToLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionApplySecurityGroupsToLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionAttachLoadBalancerToSubnetsQueryKey(
  options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=AttachLoadBalancerToSubnets',
    '/#Action=AttachLoadBalancerToSubnets',
    keyArgs,
  ] as const
}

export function getActionAttachLoadBalancerToSubnetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAttachLoadBalancerToSubnetsQueryKey>
  >({
    queryKey: getActionAttachLoadBalancerToSubnetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AttachLoadBalancerToSubnets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionAttachLoadBalancerToSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAttachLoadBalancerToSubnetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionAttachLoadBalancerToSubnetsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionAttachLoadBalancerToSubnetsMutationKey() {
  return [
    '#Action=AttachLoadBalancerToSubnets',
    '/#Action=AttachLoadBalancerToSubnets',
    'POST',
  ] as const
}

export function getPostActionAttachLoadBalancerToSubnetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[0]
      options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAttachLoadBalancerToSubnetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AttachLoadBalancerToSubnets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionAttachLoadBalancerToSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[0]
          options: Parameters<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionAttachLoadBalancerToSubnetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionConfigureHealthCheckQueryKey(
  options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ConfigureHealthCheck', '/#Action=ConfigureHealthCheck', keyArgs] as const
}

export function getActionConfigureHealthCheckQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionConfigureHealthCheckQueryKey>
  >({
    queryKey: getActionConfigureHealthCheckQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ConfigureHealthCheck'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionConfigureHealthCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionConfigureHealthCheckQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionConfigureHealthCheckQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionConfigureHealthCheckMutationKey() {
  return ['#Action=ConfigureHealthCheck', '/#Action=ConfigureHealthCheck', 'POST'] as const
}

export function getPostActionConfigureHealthCheckMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[0]
      options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionConfigureHealthCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ConfigureHealthCheck'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionConfigureHealthCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[0]
          options: Parameters<(typeof client)['#Action=ConfigureHealthCheck']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionConfigureHealthCheckMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionCreateAppCookieStickinessPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateAppCookieStickinessPolicy',
    '/#Action=CreateAppCookieStickinessPolicy',
    keyArgs,
  ] as const
}

export function getActionCreateAppCookieStickinessPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateAppCookieStickinessPolicyQueryKey>
  >({
    queryKey: getActionCreateAppCookieStickinessPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateAppCookieStickinessPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionCreateAppCookieStickinessPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateAppCookieStickinessPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateAppCookieStickinessPolicyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionCreateAppCookieStickinessPolicyMutationKey() {
  return [
    '#Action=CreateAppCookieStickinessPolicy',
    '/#Action=CreateAppCookieStickinessPolicy',
    'POST',
  ] as const
}

export function getPostActionCreateAppCookieStickinessPolicyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateAppCookieStickinessPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateAppCookieStickinessPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionCreateAppCookieStickinessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateAppCookieStickinessPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionCreateLBCookieStickinessPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateLBCookieStickinessPolicy',
    '/#Action=CreateLBCookieStickinessPolicy',
    keyArgs,
  ] as const
}

export function getActionCreateLBCookieStickinessPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateLBCookieStickinessPolicyQueryKey>
  >({
    queryKey: getActionCreateLBCookieStickinessPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateLBCookieStickinessPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionCreateLBCookieStickinessPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateLBCookieStickinessPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateLBCookieStickinessPolicyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionCreateLBCookieStickinessPolicyMutationKey() {
  return [
    '#Action=CreateLBCookieStickinessPolicy',
    '/#Action=CreateLBCookieStickinessPolicy',
    'POST',
  ] as const
}

export function getPostActionCreateLBCookieStickinessPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateLBCookieStickinessPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateLBCookieStickinessPolicy'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionCreateLBCookieStickinessPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateLBCookieStickinessPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionCreateLoadBalancerQueryKey(
  options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateLoadBalancer', '/#Action=CreateLoadBalancer', keyArgs] as const
}

export function getActionCreateLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateLoadBalancerQueryKey>
  >({
    queryKey: getActionCreateLoadBalancerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateLoadBalancer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionCreateLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateLoadBalancerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionCreateLoadBalancerQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionCreateLoadBalancerMutationKey() {
  return ['#Action=CreateLoadBalancer', '/#Action=CreateLoadBalancer', 'POST'] as const
}

export function getPostActionCreateLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateLoadBalancer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionCreateLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateLoadBalancer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionCreateLoadBalancerListenersQueryKey(
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=CreateLoadBalancerListeners',
    '/#Action=CreateLoadBalancerListeners',
    keyArgs,
  ] as const
}

export function getActionCreateLoadBalancerListenersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateLoadBalancerListenersQueryKey>
  >({
    queryKey: getActionCreateLoadBalancerListenersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateLoadBalancerListeners'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionCreateLoadBalancerListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateLoadBalancerListenersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateLoadBalancerListenersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionCreateLoadBalancerListenersMutationKey() {
  return [
    '#Action=CreateLoadBalancerListeners',
    '/#Action=CreateLoadBalancerListeners',
    'POST',
  ] as const
}

export function getPostActionCreateLoadBalancerListenersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateLoadBalancerListenersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateLoadBalancerListeners'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionCreateLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateLoadBalancerListenersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionCreateLoadBalancerPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateLoadBalancerPolicy', '/#Action=CreateLoadBalancerPolicy', keyArgs] as const
}

export function getActionCreateLoadBalancerPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateLoadBalancerPolicyQueryKey>
  >({
    queryKey: getActionCreateLoadBalancerPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateLoadBalancerPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionCreateLoadBalancerPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateLoadBalancerPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionCreateLoadBalancerPolicyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionCreateLoadBalancerPolicyMutationKey() {
  return ['#Action=CreateLoadBalancerPolicy', '/#Action=CreateLoadBalancerPolicy', 'POST'] as const
}

export function getPostActionCreateLoadBalancerPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateLoadBalancerPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateLoadBalancerPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionCreateLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionCreateLoadBalancerPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteLoadBalancerQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteLoadBalancer', '/#Action=DeleteLoadBalancer', keyArgs] as const
}

export function getActionDeleteLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteLoadBalancerQueryKey>
  >({
    queryKey: getActionDeleteLoadBalancerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteLoadBalancer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteLoadBalancerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDeleteLoadBalancerQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDeleteLoadBalancerMutationKey() {
  return ['#Action=DeleteLoadBalancer', '/#Action=DeleteLoadBalancer', 'POST'] as const
}

export function getPostActionDeleteLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteLoadBalancer'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteLoadBalancer']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteLoadBalancerListenersQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeleteLoadBalancerListeners',
    '/#Action=DeleteLoadBalancerListeners',
    keyArgs,
  ] as const
}

export function getActionDeleteLoadBalancerListenersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteLoadBalancerListenersQueryKey>
  >({
    queryKey: getActionDeleteLoadBalancerListenersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteLoadBalancerListeners'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteLoadBalancerListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteLoadBalancerListenersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteLoadBalancerListenersQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDeleteLoadBalancerListenersMutationKey() {
  return [
    '#Action=DeleteLoadBalancerListeners',
    '/#Action=DeleteLoadBalancerListeners',
    'POST',
  ] as const
}

export function getPostActionDeleteLoadBalancerListenersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteLoadBalancerListenersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteLoadBalancerListeners'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteLoadBalancerListenersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeleteLoadBalancerPolicyQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteLoadBalancerPolicy', '/#Action=DeleteLoadBalancerPolicy', keyArgs] as const
}

export function getActionDeleteLoadBalancerPolicyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteLoadBalancerPolicyQueryKey>
  >({
    queryKey: getActionDeleteLoadBalancerPolicyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteLoadBalancerPolicy'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeleteLoadBalancerPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteLoadBalancerPolicyQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeleteLoadBalancerPolicyQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDeleteLoadBalancerPolicyMutationKey() {
  return ['#Action=DeleteLoadBalancerPolicy', '/#Action=DeleteLoadBalancerPolicy', 'POST'] as const
}

export function getPostActionDeleteLoadBalancerPolicyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteLoadBalancerPolicyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteLoadBalancerPolicy'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeleteLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeleteLoadBalancerPolicyMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDeregisterInstancesFromLoadBalancerQueryKey(
  options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DeregisterInstancesFromLoadBalancer',
    '/#Action=DeregisterInstancesFromLoadBalancer',
    keyArgs,
  ] as const
}

export function getActionDeregisterInstancesFromLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeregisterInstancesFromLoadBalancerQueryKey>
  >({
    queryKey: getActionDeregisterInstancesFromLoadBalancerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeregisterInstancesFromLoadBalancer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDeregisterInstancesFromLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeregisterInstancesFromLoadBalancerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDeregisterInstancesFromLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDeregisterInstancesFromLoadBalancerMutationKey() {
  return [
    '#Action=DeregisterInstancesFromLoadBalancer',
    '/#Action=DeregisterInstancesFromLoadBalancer',
    'POST',
  ] as const
}

export function getPostActionDeregisterInstancesFromLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeregisterInstancesFromLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeregisterInstancesFromLoadBalancer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDeregisterInstancesFromLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDeregisterInstancesFromLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeAccountLimitsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeAccountLimits', '/#Action=DescribeAccountLimits', keyArgs] as const
}

export function getActionDescribeAccountLimitsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeAccountLimitsQueryKey>
  >({
    queryKey: getActionDescribeAccountLimitsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeAccountLimits'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeAccountLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeAccountLimitsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeAccountLimitsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDescribeAccountLimitsMutationKey() {
  return ['#Action=DescribeAccountLimits', '/#Action=DescribeAccountLimits', 'POST'] as const
}

export function getPostActionDescribeAccountLimitsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeAccountLimitsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeAccountLimits'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeAccountLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeAccountLimits']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeAccountLimitsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeInstanceHealthQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeInstanceHealth', '/#Action=DescribeInstanceHealth', keyArgs] as const
}

export function getActionDescribeInstanceHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeInstanceHealthQueryKey>
  >({
    queryKey: getActionDescribeInstanceHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeInstanceHealth'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeInstanceHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeInstanceHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeInstanceHealthQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeInstanceHealthMutationKey() {
  return ['#Action=DescribeInstanceHealth', '/#Action=DescribeInstanceHealth', 'POST'] as const
}

export function getPostActionDescribeInstanceHealthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeInstanceHealthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeInstanceHealth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeInstanceHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeInstanceHealth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeInstanceHealthMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeLoadBalancerAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLoadBalancerAttributes',
    '/#Action=DescribeLoadBalancerAttributes',
    keyArgs,
  ] as const
}

export function getActionDescribeLoadBalancerAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLoadBalancerAttributesQueryKey>
  >({
    queryKey: getActionDescribeLoadBalancerAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeLoadBalancerAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeLoadBalancerAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeLoadBalancerAttributesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeLoadBalancerAttributesMutationKey() {
  return [
    '#Action=DescribeLoadBalancerAttributes',
    '/#Action=DescribeLoadBalancerAttributes',
    'POST',
  ] as const
}

export function getPostActionDescribeLoadBalancerAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLoadBalancerAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeLoadBalancerAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeLoadBalancerPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLoadBalancerPolicies',
    '/#Action=DescribeLoadBalancerPolicies',
    keyArgs,
  ] as const
}

export function getActionDescribeLoadBalancerPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLoadBalancerPoliciesQueryKey>
  >({
    queryKey: getActionDescribeLoadBalancerPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeLoadBalancerPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeLoadBalancerPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeLoadBalancerPoliciesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeLoadBalancerPoliciesMutationKey() {
  return [
    '#Action=DescribeLoadBalancerPolicies',
    '/#Action=DescribeLoadBalancerPolicies',
    'POST',
  ] as const
}

export function getPostActionDescribeLoadBalancerPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLoadBalancerPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerPolicies'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeLoadBalancerPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeLoadBalancerPoliciesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeLoadBalancerPolicyTypesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeLoadBalancerPolicyTypes',
    '/#Action=DescribeLoadBalancerPolicyTypes',
    keyArgs,
  ] as const
}

export function getActionDescribeLoadBalancerPolicyTypesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLoadBalancerPolicyTypesQueryKey>
  >({
    queryKey: getActionDescribeLoadBalancerPolicyTypesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerPolicyTypes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeLoadBalancerPolicyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeLoadBalancerPolicyTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDescribeLoadBalancerPolicyTypesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDescribeLoadBalancerPolicyTypesMutationKey() {
  return [
    '#Action=DescribeLoadBalancerPolicyTypes',
    '/#Action=DescribeLoadBalancerPolicyTypes',
    'POST',
  ] as const
}

export function getPostActionDescribeLoadBalancerPolicyTypesMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLoadBalancerPolicyTypesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancerPolicyTypes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeLoadBalancerPolicyTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeLoadBalancerPolicyTypesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeLoadBalancersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeLoadBalancers', '/#Action=DescribeLoadBalancers', keyArgs] as const
}

export function getActionDescribeLoadBalancersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeLoadBalancersQueryKey>
  >({
    queryKey: getActionDescribeLoadBalancersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeLoadBalancers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeLoadBalancersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeLoadBalancersQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDescribeLoadBalancersMutationKey() {
  return ['#Action=DescribeLoadBalancers', '/#Action=DescribeLoadBalancers', 'POST'] as const
}

export function getPostActionDescribeLoadBalancersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeLoadBalancersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeLoadBalancers'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeLoadBalancers']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeLoadBalancersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDescribeTagsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTags', '/#Action=DescribeTags', keyArgs] as const
}

export function getActionDescribeTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTagsQueryKey>
  >({
    queryKey: getActionDescribeTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDescribeTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTags']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionDescribeTagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionDescribeTagsMutationKey() {
  return ['#Action=DescribeTags', '/#Action=DescribeTags', 'POST'] as const
}

export function getPostActionDescribeTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDescribeTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDetachLoadBalancerFromSubnetsQueryKey(
  options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DetachLoadBalancerFromSubnets',
    '/#Action=DetachLoadBalancerFromSubnets',
    keyArgs,
  ] as const
}

export function getActionDetachLoadBalancerFromSubnetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDetachLoadBalancerFromSubnetsQueryKey>
  >({
    queryKey: getActionDetachLoadBalancerFromSubnetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DetachLoadBalancerFromSubnets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDetachLoadBalancerFromSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDetachLoadBalancerFromSubnetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDetachLoadBalancerFromSubnetsQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDetachLoadBalancerFromSubnetsMutationKey() {
  return [
    '#Action=DetachLoadBalancerFromSubnets',
    '/#Action=DetachLoadBalancerFromSubnets',
    'POST',
  ] as const
}

export function getPostActionDetachLoadBalancerFromSubnetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[0]
      options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDetachLoadBalancerFromSubnetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DetachLoadBalancerFromSubnets'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDetachLoadBalancerFromSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[0]
          options: Parameters<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDetachLoadBalancerFromSubnetsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionDisableAvailabilityZonesForLoadBalancerQueryKey(
  options: Parameters<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DisableAvailabilityZonesForLoadBalancer',
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    keyArgs,
  ] as const
}

export function getActionDisableAvailabilityZonesForLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDisableAvailabilityZonesForLoadBalancerQueryKey>
  >({
    queryKey: getActionDisableAvailabilityZonesForLoadBalancerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DisableAvailabilityZonesForLoadBalancer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionDisableAvailabilityZonesForLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDisableAvailabilityZonesForLoadBalancerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionDisableAvailabilityZonesForLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionDisableAvailabilityZonesForLoadBalancerMutationKey() {
  return [
    '#Action=DisableAvailabilityZonesForLoadBalancer',
    '/#Action=DisableAvailabilityZonesForLoadBalancer',
    'POST',
  ] as const
}

export function getPostActionDisableAvailabilityZonesForLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDisableAvailabilityZonesForLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DisableAvailabilityZonesForLoadBalancer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionDisableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionDisableAvailabilityZonesForLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionEnableAvailabilityZonesForLoadBalancerQueryKey(
  options: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=EnableAvailabilityZonesForLoadBalancer',
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    keyArgs,
  ] as const
}

export function getActionEnableAvailabilityZonesForLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionEnableAvailabilityZonesForLoadBalancerQueryKey>
  >({
    queryKey: getActionEnableAvailabilityZonesForLoadBalancerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=EnableAvailabilityZonesForLoadBalancer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionEnableAvailabilityZonesForLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionEnableAvailabilityZonesForLoadBalancerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionEnableAvailabilityZonesForLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionEnableAvailabilityZonesForLoadBalancerMutationKey() {
  return [
    '#Action=EnableAvailabilityZonesForLoadBalancer',
    '/#Action=EnableAvailabilityZonesForLoadBalancer',
    'POST',
  ] as const
}

export function getPostActionEnableAvailabilityZonesForLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionEnableAvailabilityZonesForLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=EnableAvailabilityZonesForLoadBalancer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionEnableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionEnableAvailabilityZonesForLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionModifyLoadBalancerAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyLoadBalancerAttributes',
    '/#Action=ModifyLoadBalancerAttributes',
    keyArgs,
  ] as const
}

export function getActionModifyLoadBalancerAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyLoadBalancerAttributesQueryKey>
  >({
    queryKey: getActionModifyLoadBalancerAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyLoadBalancerAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionModifyLoadBalancerAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyLoadBalancerAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionModifyLoadBalancerAttributesQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionModifyLoadBalancerAttributesMutationKey() {
  return [
    '#Action=ModifyLoadBalancerAttributes',
    '/#Action=ModifyLoadBalancerAttributes',
    'POST',
  ] as const
}

export function getPostActionModifyLoadBalancerAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyLoadBalancerAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyLoadBalancerAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionModifyLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionModifyLoadBalancerAttributesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionRegisterInstancesWithLoadBalancerQueryKey(
  options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RegisterInstancesWithLoadBalancer',
    '/#Action=RegisterInstancesWithLoadBalancer',
    keyArgs,
  ] as const
}

export function getActionRegisterInstancesWithLoadBalancerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRegisterInstancesWithLoadBalancerQueryKey>
  >({
    queryKey: getActionRegisterInstancesWithLoadBalancerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RegisterInstancesWithLoadBalancer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionRegisterInstancesWithLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRegisterInstancesWithLoadBalancerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionRegisterInstancesWithLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionRegisterInstancesWithLoadBalancerMutationKey() {
  return [
    '#Action=RegisterInstancesWithLoadBalancer',
    '/#Action=RegisterInstancesWithLoadBalancer',
    'POST',
  ] as const
}

export function getPostActionRegisterInstancesWithLoadBalancerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>[0]
      options: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRegisterInstancesWithLoadBalancerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RegisterInstancesWithLoadBalancer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionRegisterInstancesWithLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionRegisterInstancesWithLoadBalancerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionRemoveTagsQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveTags']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RemoveTags', '/#Action=RemoveTags', keyArgs] as const
}

export function getActionRemoveTagsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RemoveTags']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRemoveTagsQueryKey>
  >({
    queryKey: getActionRemoveTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RemoveTags'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionRemoveTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveTagsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveTags']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getActionRemoveTagsQueryOptions<TData, TError>(clientOptions), ...query }
  })
}

export function getPostActionRemoveTagsMutationKey() {
  return ['#Action=RemoveTags', '/#Action=RemoveTags', 'POST'] as const
}

export function getPostActionRemoveTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveTags']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveTags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveTags'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionRemoveTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RemoveTags']['post']>[0]
          options: Parameters<(typeof client)['#Action=RemoveTags']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionRemoveTagsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionSetLoadBalancerListenerSSLCertificateQueryKey(
  options: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetLoadBalancerListenerSSLCertificate',
    '/#Action=SetLoadBalancerListenerSSLCertificate',
    keyArgs,
  ] as const
}

export function getActionSetLoadBalancerListenerSSLCertificateQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetLoadBalancerListenerSSLCertificateQueryKey>
  >({
    queryKey: getActionSetLoadBalancerListenerSSLCertificateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetLoadBalancerListenerSSLCertificate'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionSetLoadBalancerListenerSSLCertificate<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetLoadBalancerListenerSSLCertificateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetLoadBalancerListenerSSLCertificateQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionSetLoadBalancerListenerSSLCertificateMutationKey() {
  return [
    '#Action=SetLoadBalancerListenerSSLCertificate',
    '/#Action=SetLoadBalancerListenerSSLCertificate',
    'POST',
  ] as const
}

export function getPostActionSetLoadBalancerListenerSSLCertificateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>[0]
      options: Parameters<
        (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetLoadBalancerListenerSSLCertificateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetLoadBalancerListenerSSLCertificate'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionSetLoadBalancerListenerSSLCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetLoadBalancerListenerSSLCertificateMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionSetLoadBalancerPoliciesForBackendServerQueryKey(
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetLoadBalancerPoliciesForBackendServer',
    '/#Action=SetLoadBalancerPoliciesForBackendServer',
    keyArgs,
  ] as const
}

export function getActionSetLoadBalancerPoliciesForBackendServerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
    >['error'],
    null
  >,
>(
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetLoadBalancerPoliciesForBackendServerQueryKey>
  >({
    queryKey: getActionSetLoadBalancerPoliciesForBackendServerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetLoadBalancerPoliciesForBackendServer'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionSetLoadBalancerPoliciesForBackendServer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetLoadBalancerPoliciesForBackendServerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['get']
    >[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetLoadBalancerPoliciesForBackendServerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionSetLoadBalancerPoliciesForBackendServerMutationKey() {
  return [
    '#Action=SetLoadBalancerPoliciesForBackendServer',
    '/#Action=SetLoadBalancerPoliciesForBackendServer',
    'POST',
  ] as const
}

export function getPostActionSetLoadBalancerPoliciesForBackendServerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
      >[0]
      options: Parameters<
        (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetLoadBalancerPoliciesForBackendServerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetLoadBalancerPoliciesForBackendServer'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionSetLoadBalancerPoliciesForBackendServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
          >[0]
          options: Parameters<
            (typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetLoadBalancerPoliciesForBackendServerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}

export function getActionSetLoadBalancerPoliciesOfListenerQueryKey(
  options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=SetLoadBalancerPoliciesOfListener',
    '/#Action=SetLoadBalancerPoliciesOfListener',
    keyArgs,
  ] as const
}

export function getActionSetLoadBalancerPoliciesOfListenerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>
    >['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetLoadBalancerPoliciesOfListenerQueryKey>
  >({
    queryKey: getActionSetLoadBalancerPoliciesOfListenerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetLoadBalancerPoliciesOfListener'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function injectActionSetLoadBalancerPoliciesOfListener<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>
    >['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetLoadBalancerPoliciesOfListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['get']>[0]
  },
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getActionSetLoadBalancerPoliciesOfListenerQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  })
}

export function getPostActionSetLoadBalancerPoliciesOfListenerMutationKey() {
  return [
    '#Action=SetLoadBalancerPoliciesOfListener',
    '/#Action=SetLoadBalancerPoliciesOfListener',
    'POST',
  ] as const
}

export function getPostActionSetLoadBalancerPoliciesOfListenerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetLoadBalancerPoliciesOfListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetLoadBalancerPoliciesOfListener'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function injectPostActionSetLoadBalancerPoliciesOfListener<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>[0]
          options: Parameters<
            (typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostActionSetLoadBalancerPoliciesOfListenerMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
}
