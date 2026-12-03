import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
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

export function useActionAddTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionAddTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionAddTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionAddTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionAddTags<
  TError = Exclude<Awaited<ReturnType<(typeof client)['#Action=AddTags']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAddTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionApplySecurityGroupsToLoadBalancer<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionApplySecurityGroupsToLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionApplySecurityGroupsToLoadBalancer<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionApplySecurityGroupsToLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionApplySecurityGroupsToLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=ApplySecurityGroupsToLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionApplySecurityGroupsToLoadBalancerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionAttachLoadBalancerToSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAttachLoadBalancerToSubnetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAttachLoadBalancerToSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAttachLoadBalancerToSubnetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionAttachLoadBalancerToSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AttachLoadBalancerToSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAttachLoadBalancerToSubnetsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionConfigureHealthCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionConfigureHealthCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionConfigureHealthCheck<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionConfigureHealthCheckQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionConfigureHealthCheck<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ConfigureHealthCheck']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionConfigureHealthCheckMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionCreateAppCookieStickinessPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateAppCookieStickinessPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateAppCookieStickinessPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateAppCookieStickinessPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionCreateAppCookieStickinessPolicy<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=CreateAppCookieStickinessPolicy']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateAppCookieStickinessPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionCreateLBCookieStickinessPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateLBCookieStickinessPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateLBCookieStickinessPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateLBCookieStickinessPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionCreateLBCookieStickinessPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLBCookieStickinessPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateLBCookieStickinessPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionCreateLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateLoadBalancerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateLoadBalancerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionCreateLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateLoadBalancerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionCreateLoadBalancerListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateLoadBalancerListenersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateLoadBalancerListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateLoadBalancerListenersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionCreateLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateLoadBalancerListenersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionCreateLoadBalancerPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionCreateLoadBalancerPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionCreateLoadBalancerPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionCreateLoadBalancerPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionCreateLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateLoadBalancerPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateLoadBalancerPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeleteLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteLoadBalancerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteLoadBalancer<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteLoadBalancerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDeleteLoadBalancer<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancer']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteLoadBalancerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeleteLoadBalancerListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteLoadBalancerListenersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteLoadBalancerListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteLoadBalancerListenersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDeleteLoadBalancerListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteLoadBalancerListenersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeleteLoadBalancerPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeleteLoadBalancerPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeleteLoadBalancerPolicy<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeleteLoadBalancerPolicyQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDeleteLoadBalancerPolicy<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteLoadBalancerPolicy']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteLoadBalancerPolicyMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDeregisterInstancesFromLoadBalancer<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDeregisterInstancesFromLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDeregisterInstancesFromLoadBalancer<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDeregisterInstancesFromLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDeregisterInstancesFromLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DeregisterInstancesFromLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeregisterInstancesFromLoadBalancerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeAccountLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeAccountLimitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeAccountLimits<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeAccountLimitsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeAccountLimits<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeAccountLimits']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeAccountLimitsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeInstanceHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeInstanceHealthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeInstanceHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeInstanceHealthQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeInstanceHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeInstanceHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeInstanceHealthMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeLoadBalancerAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeLoadBalancerAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeLoadBalancerAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeLoadBalancerAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeLoadBalancerAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeLoadBalancerPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeLoadBalancerPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeLoadBalancerPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeLoadBalancerPoliciesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeLoadBalancerPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeLoadBalancerPoliciesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeLoadBalancerPolicyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeLoadBalancerPolicyTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeLoadBalancerPolicyTypes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeLoadBalancerPolicyTypesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeLoadBalancerPolicyTypes<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DescribeLoadBalancerPolicyTypes']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeLoadBalancerPolicyTypesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeLoadBalancers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeLoadBalancersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeLoadBalancers<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeLoadBalancersQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDescribeLoadBalancers<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeLoadBalancers']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeLoadBalancersMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDescribeTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionDescribeTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDetachLoadBalancerFromSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDetachLoadBalancerFromSubnetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDetachLoadBalancerFromSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDetachLoadBalancerFromSubnetsQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDetachLoadBalancerFromSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DetachLoadBalancerFromSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDetachLoadBalancerFromSubnetsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionDisableAvailabilityZonesForLoadBalancer<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDisableAvailabilityZonesForLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDisableAvailabilityZonesForLoadBalancer<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDisableAvailabilityZonesForLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionDisableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=DisableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDisableAvailabilityZonesForLoadBalancerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionEnableAvailabilityZonesForLoadBalancer<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionEnableAvailabilityZonesForLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionEnableAvailabilityZonesForLoadBalancer<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionEnableAvailabilityZonesForLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionEnableAvailabilityZonesForLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=EnableAvailabilityZonesForLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionEnableAvailabilityZonesForLoadBalancerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionModifyLoadBalancerAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyLoadBalancerAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyLoadBalancerAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyLoadBalancerAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionModifyLoadBalancerAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyLoadBalancerAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyLoadBalancerAttributesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionRegisterInstancesWithLoadBalancer<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRegisterInstancesWithLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRegisterInstancesWithLoadBalancer<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRegisterInstancesWithLoadBalancerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionRegisterInstancesWithLoadBalancer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=RegisterInstancesWithLoadBalancer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRegisterInstancesWithLoadBalancerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionRemoveTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRemoveTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRemoveTags<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRemoveTagsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostActionRemoveTags<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveTags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRemoveTagsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionSetLoadBalancerListenerSSLCertificate<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetLoadBalancerListenerSSLCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetLoadBalancerListenerSSLCertificate<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetLoadBalancerListenerSSLCertificateQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionSetLoadBalancerListenerSSLCertificate<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerListenerSSLCertificate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetLoadBalancerListenerSSLCertificateMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionSetLoadBalancerPoliciesForBackendServer<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetLoadBalancerPoliciesForBackendServerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetLoadBalancerPoliciesForBackendServer<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetLoadBalancerPoliciesForBackendServerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionSetLoadBalancerPoliciesForBackendServer<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesForBackendServer']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetLoadBalancerPoliciesForBackendServerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useActionSetLoadBalancerPoliciesOfListener<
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
  options: {
    query?: Omit<
      UseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionSetLoadBalancerPoliciesOfListenerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionSetLoadBalancerPoliciesOfListener<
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
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionSetLoadBalancerPoliciesOfListenerQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePostActionSetLoadBalancerPoliciesOfListener<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['#Action=SetLoadBalancerPoliciesOfListener']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetLoadBalancerPoliciesOfListenerMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
