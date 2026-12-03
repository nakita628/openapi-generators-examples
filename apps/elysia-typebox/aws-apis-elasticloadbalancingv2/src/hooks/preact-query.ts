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

export function getActionAddListenerCertificatesKey() {
  return ['#Action=AddListenerCertificates'] as const
}

export function getActionAddTagsKey() {
  return ['#Action=AddTags'] as const
}

export function getActionCreateListenerKey() {
  return ['#Action=CreateListener'] as const
}

export function getActionCreateLoadBalancerKey() {
  return ['#Action=CreateLoadBalancer'] as const
}

export function getActionCreateRuleKey() {
  return ['#Action=CreateRule'] as const
}

export function getActionCreateTargetGroupKey() {
  return ['#Action=CreateTargetGroup'] as const
}

export function getActionDeleteListenerKey() {
  return ['#Action=DeleteListener'] as const
}

export function getActionDeleteLoadBalancerKey() {
  return ['#Action=DeleteLoadBalancer'] as const
}

export function getActionDeleteRuleKey() {
  return ['#Action=DeleteRule'] as const
}

export function getActionDeleteTargetGroupKey() {
  return ['#Action=DeleteTargetGroup'] as const
}

export function getActionDeregisterTargetsKey() {
  return ['#Action=DeregisterTargets'] as const
}

export function getActionDescribeAccountLimitsKey() {
  return ['#Action=DescribeAccountLimits'] as const
}

export function getActionDescribeListenerCertificatesKey() {
  return ['#Action=DescribeListenerCertificates'] as const
}

export function getActionDescribeListenersKey() {
  return ['#Action=DescribeListeners'] as const
}

export function getActionDescribeLoadBalancerAttributesKey() {
  return ['#Action=DescribeLoadBalancerAttributes'] as const
}

export function getActionDescribeLoadBalancersKey() {
  return ['#Action=DescribeLoadBalancers'] as const
}

export function getActionDescribeRulesKey() {
  return ['#Action=DescribeRules'] as const
}

export function getActionDescribeSSLPoliciesKey() {
  return ['#Action=DescribeSSLPolicies'] as const
}

export function getActionDescribeTagsKey() {
  return ['#Action=DescribeTags'] as const
}

export function getActionDescribeTargetGroupAttributesKey() {
  return ['#Action=DescribeTargetGroupAttributes'] as const
}

export function getActionDescribeTargetGroupsKey() {
  return ['#Action=DescribeTargetGroups'] as const
}

export function getActionDescribeTargetHealthKey() {
  return ['#Action=DescribeTargetHealth'] as const
}

export function getActionModifyListenerKey() {
  return ['#Action=ModifyListener'] as const
}

export function getActionModifyLoadBalancerAttributesKey() {
  return ['#Action=ModifyLoadBalancerAttributes'] as const
}

export function getActionModifyRuleKey() {
  return ['#Action=ModifyRule'] as const
}

export function getActionModifyTargetGroupKey() {
  return ['#Action=ModifyTargetGroup'] as const
}

export function getActionModifyTargetGroupAttributesKey() {
  return ['#Action=ModifyTargetGroupAttributes'] as const
}

export function getActionRegisterTargetsKey() {
  return ['#Action=RegisterTargets'] as const
}

export function getActionRemoveListenerCertificatesKey() {
  return ['#Action=RemoveListenerCertificates'] as const
}

export function getActionRemoveTagsKey() {
  return ['#Action=RemoveTags'] as const
}

export function getActionSetIpAddressTypeKey() {
  return ['#Action=SetIpAddressType'] as const
}

export function getActionSetRulePrioritiesKey() {
  return ['#Action=SetRulePriorities'] as const
}

export function getActionSetSecurityGroupsKey() {
  return ['#Action=SetSecurityGroups'] as const
}

export function getActionSetSubnetsKey() {
  return ['#Action=SetSubnets'] as const
}

export function getActionAddListenerCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=AddListenerCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=AddListenerCertificates', '/#Action=AddListenerCertificates', keyArgs] as const
}

export function getActionAddListenerCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=AddListenerCertificates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionAddListenerCertificatesQueryKey>
  >({
    queryKey: getActionAddListenerCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=AddListenerCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionAddListenerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddListenerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddListenerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionAddListenerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionAddListenerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionAddListenerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=AddListenerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionAddListenerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionAddListenerCertificatesMutationKey() {
  return ['#Action=AddListenerCertificates', '/#Action=AddListenerCertificates', 'POST'] as const
}

export function getPostActionAddListenerCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=AddListenerCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=AddListenerCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionAddListenerCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=AddListenerCertificates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionAddListenerCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=AddListenerCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=AddListenerCertificates']['post']>[0]
          options: Parameters<(typeof client)['#Action=AddListenerCertificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionAddListenerCertificatesMutationOptions<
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

export function getActionCreateListenerQueryKey(
  options: Parameters<(typeof client)['#Action=CreateListener']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateListener', '/#Action=CreateListener', keyArgs] as const
}

export function getActionCreateListenerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateListener']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateListenerQueryKey>
  >({
    queryKey: getActionCreateListenerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateListener'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateListener<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateListener']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateListenerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateListener<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateListener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateListener']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateListenerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateListenerMutationKey() {
  return ['#Action=CreateListener', '/#Action=CreateListener', 'POST'] as const
}

export function getPostActionCreateListenerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateListener']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateListener']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateListener']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateListener'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateListener<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateListener']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateListener']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateListener']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateListener']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateListenerMutationOptions<TError, TOnMutateResult>()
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

export function getActionCreateRuleQueryKey(
  options: Parameters<(typeof client)['#Action=CreateRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateRule', '/#Action=CreateRule', keyArgs] as const
}

export function getActionCreateRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateRuleQueryKey>
  >({
    queryKey: getActionCreateRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateRuleMutationKey() {
  return ['#Action=CreateRule', '/#Action=CreateRule', 'POST'] as const
}

export function getPostActionCreateRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateRule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateRule']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateRule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateRuleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionCreateTargetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=CreateTargetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=CreateTargetGroup', '/#Action=CreateTargetGroup', keyArgs] as const
}

export function getActionCreateTargetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=CreateTargetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionCreateTargetGroupQueryKey>
  >({
    queryKey: getActionCreateTargetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=CreateTargetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionCreateTargetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTargetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTargetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionCreateTargetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionCreateTargetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionCreateTargetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=CreateTargetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionCreateTargetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionCreateTargetGroupMutationKey() {
  return ['#Action=CreateTargetGroup', '/#Action=CreateTargetGroup', 'POST'] as const
}

export function getPostActionCreateTargetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=CreateTargetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=CreateTargetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionCreateTargetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=CreateTargetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionCreateTargetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=CreateTargetGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=CreateTargetGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=CreateTargetGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionCreateTargetGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteListenerQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteListener']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteListener', '/#Action=DeleteListener', keyArgs] as const
}

export function getActionDeleteListenerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteListener']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteListenerQueryKey>
  >({
    queryKey: getActionDeleteListenerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteListener'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteListener<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteListener']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteListenerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteListener<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteListener']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteListenerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteListenerMutationKey() {
  return ['#Action=DeleteListener', '/#Action=DeleteListener', 'POST'] as const
}

export function getPostActionDeleteListenerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteListener']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteListener']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteListener'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteListener<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteListener']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteListener']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteListener']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteListenerMutationOptions<TError, TOnMutateResult>()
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

export function getActionDeleteRuleQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteRule', '/#Action=DeleteRule', keyArgs] as const
}

export function getActionDeleteRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteRuleQueryKey>
  >({
    queryKey: getActionDeleteRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteRuleMutationKey() {
  return ['#Action=DeleteRule', '/#Action=DeleteRule', 'POST'] as const
}

export function getPostActionDeleteRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteRule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteRule']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteRule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteRuleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeleteTargetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=DeleteTargetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeleteTargetGroup', '/#Action=DeleteTargetGroup', keyArgs] as const
}

export function getActionDeleteTargetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeleteTargetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeleteTargetGroupQueryKey>
  >({
    queryKey: getActionDeleteTargetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeleteTargetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeleteTargetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTargetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTargetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeleteTargetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeleteTargetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeleteTargetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeleteTargetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeleteTargetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeleteTargetGroupMutationKey() {
  return ['#Action=DeleteTargetGroup', '/#Action=DeleteTargetGroup', 'POST'] as const
}

export function getPostActionDeleteTargetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeleteTargetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeleteTargetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeleteTargetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeleteTargetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeleteTargetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeleteTargetGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeleteTargetGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeleteTargetGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeleteTargetGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDeregisterTargetsQueryKey(
  options: Parameters<(typeof client)['#Action=DeregisterTargets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DeregisterTargets', '/#Action=DeregisterTargets', keyArgs] as const
}

export function getActionDeregisterTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DeregisterTargets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDeregisterTargetsQueryKey>
  >({
    queryKey: getActionDeregisterTargetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DeregisterTargets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDeregisterTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeregisterTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeregisterTargets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDeregisterTargetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDeregisterTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDeregisterTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DeregisterTargets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDeregisterTargetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDeregisterTargetsMutationKey() {
  return ['#Action=DeregisterTargets', '/#Action=DeregisterTargets', 'POST'] as const
}

export function getPostActionDeregisterTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DeregisterTargets']['post']>[0]
      options: Parameters<(typeof client)['#Action=DeregisterTargets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDeregisterTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DeregisterTargets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDeregisterTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DeregisterTargets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DeregisterTargets']['post']>[0]
          options: Parameters<(typeof client)['#Action=DeregisterTargets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDeregisterTargetsMutationOptions<TError, TOnMutateResult>()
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

export function getActionDescribeListenerCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeListenerCertificates',
    '/#Action=DescribeListenerCertificates',
    keyArgs,
  ] as const
}

export function getActionDescribeListenerCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeListenerCertificatesQueryKey>
  >({
    queryKey: getActionDescribeListenerCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeListenerCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeListenerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeListenerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeListenerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeListenerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeListenerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeListenerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeListenerCertificatesMutationKey() {
  return [
    '#Action=DescribeListenerCertificates',
    '/#Action=DescribeListenerCertificates',
    'POST',
  ] as const
}

export function getPostActionDescribeListenerCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeListenerCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeListenerCertificates'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeListenerCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeListenerCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeListenerCertificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeListenerCertificatesMutationOptions<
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

export function getActionDescribeListenersQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeListeners']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeListeners', '/#Action=DescribeListeners', keyArgs] as const
}

export function getActionDescribeListenersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeListeners']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeListenersQueryKey>
  >({
    queryKey: getActionDescribeListenersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeListeners'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeListenersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeListeners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeListenersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeListeners<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeListenersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeListeners']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeListenersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeListenersMutationKey() {
  return ['#Action=DescribeListeners', '/#Action=DescribeListeners', 'POST'] as const
}

export function getPostActionDescribeListenersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeListeners']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeListeners']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeListenersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeListeners'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeListeners<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeListeners']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeListeners']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeListeners']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeListenersMutationOptions<TError, TOnMutateResult>()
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

export function getActionDescribeRulesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeRules']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeRules', '/#Action=DescribeRules', keyArgs] as const
}

export function getActionDescribeRulesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeRules']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeRulesQueryKey>
  >({
    queryKey: getActionDescribeRulesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeRules'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeRules<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeRulesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeRules']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeRulesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeRulesMutationKey() {
  return ['#Action=DescribeRules', '/#Action=DescribeRules', 'POST'] as const
}

export function getPostActionDescribeRulesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeRules']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeRules']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeRulesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeRules'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeRules<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeRules']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeRules']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeRules']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeRulesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionDescribeSSLPoliciesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeSSLPolicies', '/#Action=DescribeSSLPolicies', keyArgs] as const
}

export function getActionDescribeSSLPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeSSLPoliciesQueryKey>
  >({
    queryKey: getActionDescribeSSLPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeSSLPolicies'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeSSLPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeSSLPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeSSLPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeSSLPolicies<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeSSLPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeSSLPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeSSLPoliciesMutationKey() {
  return ['#Action=DescribeSSLPolicies', '/#Action=DescribeSSLPolicies', 'POST'] as const
}

export function getPostActionDescribeSSLPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeSSLPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeSSLPolicies'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeSSLPolicies<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeSSLPolicies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeSSLPolicies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeSSLPoliciesMutationOptions<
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

export function getActionDescribeTargetGroupAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=DescribeTargetGroupAttributes',
    '/#Action=DescribeTargetGroupAttributes',
    keyArgs,
  ] as const
}

export function getActionDescribeTargetGroupAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTargetGroupAttributesQueryKey>
  >({
    queryKey: getActionDescribeTargetGroupAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTargetGroupAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeTargetGroupAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTargetGroupAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionDescribeTargetGroupAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionDescribeTargetGroupAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTargetGroupAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionDescribeTargetGroupAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionDescribeTargetGroupAttributesMutationKey() {
  return [
    '#Action=DescribeTargetGroupAttributes',
    '/#Action=DescribeTargetGroupAttributes',
    'POST',
  ] as const
}

export function getPostActionDescribeTargetGroupAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTargetGroupAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTargetGroupAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeTargetGroupAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeTargetGroupAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTargetGroupAttributesMutationOptions<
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

export function getActionDescribeTargetGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTargetGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTargetGroups', '/#Action=DescribeTargetGroups', keyArgs] as const
}

export function getActionDescribeTargetGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTargetGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTargetGroupsQueryKey>
  >({
    queryKey: getActionDescribeTargetGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTargetGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeTargetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTargetGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTargetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeTargetGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeTargetGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTargetGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTargetGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeTargetGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeTargetGroupsMutationKey() {
  return ['#Action=DescribeTargetGroups', '/#Action=DescribeTargetGroups', 'POST'] as const
}

export function getPostActionDescribeTargetGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTargetGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTargetGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTargetGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTargetGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeTargetGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeTargetGroups']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeTargetGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTargetGroupsMutationOptions<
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

export function getActionDescribeTargetHealthQueryKey(
  options: Parameters<(typeof client)['#Action=DescribeTargetHealth']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=DescribeTargetHealth', '/#Action=DescribeTargetHealth', keyArgs] as const
}

export function getActionDescribeTargetHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=DescribeTargetHealth']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionDescribeTargetHealthQueryKey>
  >({
    queryKey: getActionDescribeTargetHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=DescribeTargetHealth'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionDescribeTargetHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTargetHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTargetHealth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionDescribeTargetHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionDescribeTargetHealth<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionDescribeTargetHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=DescribeTargetHealth']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionDescribeTargetHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionDescribeTargetHealthMutationKey() {
  return ['#Action=DescribeTargetHealth', '/#Action=DescribeTargetHealth', 'POST'] as const
}

export function getPostActionDescribeTargetHealthMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=DescribeTargetHealth']['post']>[0]
      options: Parameters<(typeof client)['#Action=DescribeTargetHealth']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionDescribeTargetHealthMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=DescribeTargetHealth'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionDescribeTargetHealth<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=DescribeTargetHealth']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=DescribeTargetHealth']['post']>[0]
          options: Parameters<(typeof client)['#Action=DescribeTargetHealth']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionDescribeTargetHealthMutationOptions<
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

export function getActionModifyListenerQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyListener']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyListener', '/#Action=ModifyListener', keyArgs] as const
}

export function getActionModifyListenerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyListener']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyListenerQueryKey>
  >({
    queryKey: getActionModifyListenerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyListener'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyListener<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyListener']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionModifyListenerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionModifyListener<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyListenerQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyListener']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionModifyListenerQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionModifyListenerMutationKey() {
  return ['#Action=ModifyListener', '/#Action=ModifyListener', 'POST'] as const
}

export function getPostActionModifyListenerMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyListener']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyListener']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyListenerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyListener'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyListener<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyListener']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyListener']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyListener']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyListenerMutationOptions<TError, TOnMutateResult>()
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

export function getActionModifyRuleQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyRule']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyRule', '/#Action=ModifyRule', keyArgs] as const
}

export function getActionModifyRuleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyRule']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyRuleQueryKey>
  >({
    queryKey: getActionModifyRuleQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyRule'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionModifyRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionModifyRule<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyRuleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyRule']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionModifyRuleQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionModifyRuleMutationKey() {
  return ['#Action=ModifyRule', '/#Action=ModifyRule', 'POST'] as const
}

export function getPostActionModifyRuleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyRule']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyRule']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyRuleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyRule'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyRule<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyRule']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyRule']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyRule']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyRuleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyTargetGroupQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyTargetGroup']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=ModifyTargetGroup', '/#Action=ModifyTargetGroup', keyArgs] as const
}

export function getActionModifyTargetGroupQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyTargetGroup']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyTargetGroupQueryKey>
  >({
    queryKey: getActionModifyTargetGroupQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyTargetGroup'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyTargetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyTargetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyTargetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionModifyTargetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionModifyTargetGroup<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyTargetGroupQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyTargetGroup']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionModifyTargetGroupQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionModifyTargetGroupMutationKey() {
  return ['#Action=ModifyTargetGroup', '/#Action=ModifyTargetGroup', 'POST'] as const
}

export function getPostActionModifyTargetGroupMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyTargetGroup']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyTargetGroup']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyTargetGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyTargetGroup'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyTargetGroup<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroup']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyTargetGroup']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyTargetGroup']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyTargetGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionModifyTargetGroupAttributesQueryKey(
  options: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=ModifyTargetGroupAttributes',
    '/#Action=ModifyTargetGroupAttributes',
    keyArgs,
  ] as const
}

export function getActionModifyTargetGroupAttributesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionModifyTargetGroupAttributesQueryKey>
  >({
    queryKey: getActionModifyTargetGroupAttributesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=ModifyTargetGroupAttributes'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionModifyTargetGroupAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyTargetGroupAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionModifyTargetGroupAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionModifyTargetGroupAttributes<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionModifyTargetGroupAttributesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionModifyTargetGroupAttributesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionModifyTargetGroupAttributesMutationKey() {
  return [
    '#Action=ModifyTargetGroupAttributes',
    '/#Action=ModifyTargetGroupAttributes',
    'POST',
  ] as const
}

export function getPostActionModifyTargetGroupAttributesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>[0]
      options: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionModifyTargetGroupAttributesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=ModifyTargetGroupAttributes'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostActionModifyTargetGroupAttributes<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>[0]
          options: Parameters<(typeof client)['#Action=ModifyTargetGroupAttributes']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionModifyTargetGroupAttributesMutationOptions<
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

export function getActionRegisterTargetsQueryKey(
  options: Parameters<(typeof client)['#Action=RegisterTargets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=RegisterTargets', '/#Action=RegisterTargets', keyArgs] as const
}

export function getActionRegisterTargetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RegisterTargets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRegisterTargetsQueryKey>
  >({
    queryKey: getActionRegisterTargetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RegisterTargets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRegisterTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRegisterTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterTargets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionRegisterTargetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionRegisterTargets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRegisterTargetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RegisterTargets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionRegisterTargetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionRegisterTargetsMutationKey() {
  return ['#Action=RegisterTargets', '/#Action=RegisterTargets', 'POST'] as const
}

export function getPostActionRegisterTargetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RegisterTargets']['post']>[0]
      options: Parameters<(typeof client)['#Action=RegisterTargets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRegisterTargetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RegisterTargets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRegisterTargets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RegisterTargets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RegisterTargets']['post']>[0]
          options: Parameters<(typeof client)['#Action=RegisterTargets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRegisterTargetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionRemoveListenerCertificatesQueryKey(
  options: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    '#Action=RemoveListenerCertificates',
    '/#Action=RemoveListenerCertificates',
    keyArgs,
  ] as const
}

export function getActionRemoveListenerCertificatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionRemoveListenerCertificatesQueryKey>
  >({
    queryKey: getActionRemoveListenerCertificatesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=RemoveListenerCertificates'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionRemoveListenerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveListenerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getActionRemoveListenerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseActionRemoveListenerCertificates<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionRemoveListenerCertificatesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getActionRemoveListenerCertificatesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostActionRemoveListenerCertificatesMutationKey() {
  return [
    '#Action=RemoveListenerCertificates',
    '/#Action=RemoveListenerCertificates',
    'POST',
  ] as const
}

export function getPostActionRemoveListenerCertificatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['post']>[0]
      options: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionRemoveListenerCertificatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=RemoveListenerCertificates'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionRemoveListenerCertificates<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=RemoveListenerCertificates']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['post']>[0]
          options: Parameters<(typeof client)['#Action=RemoveListenerCertificates']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionRemoveListenerCertificatesMutationOptions<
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

export function getActionSetIpAddressTypeQueryKey(
  options: Parameters<(typeof client)['#Action=SetIpAddressType']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetIpAddressType', '/#Action=SetIpAddressType', keyArgs] as const
}

export function getActionSetIpAddressTypeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetIpAddressType']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetIpAddressTypeQueryKey>
  >({
    queryKey: getActionSetIpAddressTypeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetIpAddressType'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetIpAddressType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIpAddressTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIpAddressType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetIpAddressTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetIpAddressType<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetIpAddressTypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetIpAddressType']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetIpAddressTypeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSetIpAddressTypeMutationKey() {
  return ['#Action=SetIpAddressType', '/#Action=SetIpAddressType', 'POST'] as const
}

export function getPostActionSetIpAddressTypeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetIpAddressType']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetIpAddressType']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetIpAddressTypeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetIpAddressType'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetIpAddressType<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetIpAddressType']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetIpAddressType']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetIpAddressType']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetIpAddressTypeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetRulePrioritiesQueryKey(
  options: Parameters<(typeof client)['#Action=SetRulePriorities']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetRulePriorities', '/#Action=SetRulePriorities', keyArgs] as const
}

export function getActionSetRulePrioritiesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetRulePriorities']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetRulePrioritiesQueryKey>
  >({
    queryKey: getActionSetRulePrioritiesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetRulePriorities'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetRulePriorities<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetRulePrioritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetRulePriorities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetRulePrioritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetRulePriorities<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetRulePrioritiesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetRulePriorities']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetRulePrioritiesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSetRulePrioritiesMutationKey() {
  return ['#Action=SetRulePriorities', '/#Action=SetRulePriorities', 'POST'] as const
}

export function getPostActionSetRulePrioritiesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetRulePriorities']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetRulePriorities']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetRulePrioritiesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetRulePriorities'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetRulePriorities<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetRulePriorities']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetRulePriorities']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetRulePriorities']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetRulePrioritiesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetSecurityGroupsQueryKey(
  options: Parameters<(typeof client)['#Action=SetSecurityGroups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetSecurityGroups', '/#Action=SetSecurityGroups', keyArgs] as const
}

export function getActionSetSecurityGroupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetSecurityGroups']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetSecurityGroupsQueryKey>
  >({
    queryKey: getActionSetSecurityGroupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetSecurityGroups'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSecurityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSecurityGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetSecurityGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetSecurityGroups<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSecurityGroupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSecurityGroups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetSecurityGroupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSetSecurityGroupsMutationKey() {
  return ['#Action=SetSecurityGroups', '/#Action=SetSecurityGroups', 'POST'] as const
}

export function getPostActionSetSecurityGroupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetSecurityGroups']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetSecurityGroups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetSecurityGroupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetSecurityGroups'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetSecurityGroups<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSecurityGroups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetSecurityGroups']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetSecurityGroups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetSecurityGroupsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getActionSetSubnetsQueryKey(
  options: Parameters<(typeof client)['#Action=SetSubnets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['#Action=SetSubnets', '/#Action=SetSubnets', keyArgs] as const
}

export function getActionSetSubnetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['#Action=SetSubnets']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getActionSetSubnetsQueryKey>
  >({
    queryKey: getActionSetSubnetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['#Action=SetSubnets'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useActionSetSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSubnetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSubnets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getActionSetSubnetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseActionSetSubnets<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getActionSetSubnetsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['#Action=SetSubnets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getActionSetSubnetsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostActionSetSubnetsMutationKey() {
  return ['#Action=SetSubnets', '/#Action=SetSubnets', 'POST'] as const
}

export function getPostActionSetSubnetsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['#Action=SetSubnets']['post']>[0]
      options: Parameters<(typeof client)['#Action=SetSubnets']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostActionSetSubnetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['#Action=SetSubnets'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostActionSetSubnets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['#Action=SetSubnets']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['#Action=SetSubnets']['post']>[0]
          options: Parameters<(typeof client)['#Action=SetSubnets']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostActionSetSubnetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
