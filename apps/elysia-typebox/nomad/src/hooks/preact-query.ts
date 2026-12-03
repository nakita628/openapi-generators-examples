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

export function getAclKey() {
  return ['acl'] as const
}

export function getAllocationKey() {
  return ['allocation'] as const
}

export function getAllocationsKey() {
  return ['allocations'] as const
}

export function getDeploymentKey() {
  return ['deployment'] as const
}

export function getDeploymentsKey() {
  return ['deployments'] as const
}

export function getEvaluationKey() {
  return ['evaluation'] as const
}

export function getEvaluationsKey() {
  return ['evaluations'] as const
}

export function getJobKey() {
  return ['job'] as const
}

export function getJobsKey() {
  return ['jobs'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getNamespaceKey() {
  return ['namespace'] as const
}

export function getNamespacesKey() {
  return ['namespaces'] as const
}

export function getNodeKey() {
  return ['node'] as const
}

export function getNodesKey() {
  return ['nodes'] as const
}

export function getOperatorKey() {
  return ['operator'] as const
}

export function getPluginKey() {
  return ['plugin'] as const
}

export function getPluginsKey() {
  return ['plugins'] as const
}

export function getQuotaKey() {
  return ['quota'] as const
}

export function getQuotasKey() {
  return ['quotas'] as const
}

export function getRegionsKey() {
  return ['regions'] as const
}

export function getScalingKey() {
  return ['scaling'] as const
}

export function getSearchKey() {
  return ['search'] as const
}

export function getStatusKey() {
  return ['status'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getValidateKey() {
  return ['validate'] as const
}

export function getVarKey() {
  return ['var'] as const
}

export function getVarsKey() {
  return ['vars'] as const
}

export function getVolumeKey() {
  return ['volume'] as const
}

export function getVolumesKey() {
  return ['volumes'] as const
}

export function getPostAclBootstrapMutationKey() {
  return ['acl', '/acl/bootstrap', 'POST'] as const
}

export function getPostAclBootstrapMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.acl.bootstrap.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.acl.bootstrap.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.acl.bootstrap.post>[0]
      options?: Parameters<typeof client.acl.bootstrap.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAclBootstrapMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acl.bootstrap.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAclBootstrap<
  TError = Exclude<Awaited<ReturnType<typeof client.acl.bootstrap.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.acl.bootstrap.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.acl.bootstrap.post>[0]
          options?: Parameters<typeof client.acl.bootstrap.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAclBootstrapMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAclPoliciesQueryKey(options?: Parameters<typeof client.acl.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['acl', '/acl/policies', keyArgs] as const
}

export function getAclPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.acl.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.acl.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.acl.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAclPoliciesQueryKey>
  >({
    queryKey: getAclPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.acl.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAclPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.acl.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.acl.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAclPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.acl.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAclPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAclPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.acl.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.acl.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAclPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.acl.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAclPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAclPolicyPolicyNameQueryKey(
  params: Parameters<typeof client.acl.policy>[0],
  options?: Parameters<ReturnType<typeof client.acl.policy>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['acl', '/acl/policy/{policyName}', params, keyArgs] as const
}

export function getAclPolicyPolicyNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.acl.policy>[0],
  options?: Parameters<ReturnType<typeof client.acl.policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAclPolicyPolicyNameQueryKey>
  >({
    queryKey: getAclPolicyPolicyNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.acl
        .policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAclPolicyPolicyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.acl.policy>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAclPolicyPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.acl.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAclPolicyPolicyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAclPolicyPolicyName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.acl.policy>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAclPolicyPolicyNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.acl.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAclPolicyPolicyNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAclPolicyPolicyNameMutationKey() {
  return ['acl', '/acl/policy/{policyName}', 'POST'] as const
}

export function getPostAclPolicyPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.acl.policy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.acl.policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.acl.policy>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.acl.policy>['post']>[0]
      options?: Parameters<ReturnType<typeof client.acl.policy>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAclPolicyPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acl.policy(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAclPolicyPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.acl.policy>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.acl.policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.policy>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.acl.policy>['post']>[0]
          options?: Parameters<ReturnType<typeof client.acl.policy>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAclPolicyPolicyNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAclPolicyPolicyNameMutationKey() {
  return ['acl', '/acl/policy/{policyName}', 'DELETE'] as const
}

export function getDeleteAclPolicyPolicyNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.acl.policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.acl.policy>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.acl.policy>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.acl.policy>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.acl.policy>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAclPolicyPolicyNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acl.policy(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAclPolicyPolicyName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.acl.policy>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.acl.policy>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.policy>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.acl.policy>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.acl.policy>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAclPolicyPolicyNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAclTokenQueryKey(options?: Parameters<typeof client.acl.token.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['acl', '/acl/token', keyArgs] as const
}

export function getAclTokenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.acl.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.token.get>>['error'], null>,
>(options?: Parameters<typeof client.acl.token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.acl.token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAclTokenQueryKey>
  >({
    queryKey: getAclTokenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.acl.token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAclToken<
  TData = Extract<Awaited<ReturnType<typeof client.acl.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.acl.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAclTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.acl.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAclTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAclToken<
  TData = Extract<Awaited<ReturnType<typeof client.acl.token.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.acl.token.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAclTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.acl.token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAclTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAclTokenTokenAccessorQueryKey(
  params: Parameters<typeof client.acl.token>[0],
  options?: Parameters<ReturnType<typeof client.acl.token>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['acl', '/acl/token/{tokenAccessor}', params, keyArgs] as const
}

export function getAclTokenTokenAccessorQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.acl.token>[0],
  options?: Parameters<ReturnType<typeof client.acl.token>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAclTokenTokenAccessorQueryKey>
  >({
    queryKey: getAclTokenTokenAccessorQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.acl
        .token(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAclTokenTokenAccessor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.acl.token>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAclTokenTokenAccessorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.acl.token>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAclTokenTokenAccessorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAclTokenTokenAccessor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.acl.token>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.token>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAclTokenTokenAccessorQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.acl.token>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAclTokenTokenAccessorQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAclTokenTokenAccessorMutationKey() {
  return ['acl', '/acl/token/{tokenAccessor}', 'POST'] as const
}

export function getPostAclTokenTokenAccessorMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.token>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.acl.token>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.acl.token>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.acl.token>['post']>[0]
      options?: Parameters<ReturnType<typeof client.acl.token>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAclTokenTokenAccessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acl.token(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAclTokenTokenAccessor<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.acl.token>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.acl.token>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.token>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.acl.token>['post']>[0]
          options?: Parameters<ReturnType<typeof client.acl.token>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAclTokenTokenAccessorMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteAclTokenTokenAccessorMutationKey() {
  return ['acl', '/acl/token/{tokenAccessor}', 'DELETE'] as const
}

export function getDeleteAclTokenTokenAccessorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.acl.token>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.acl.token>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.acl.token>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.acl.token>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.acl.token>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteAclTokenTokenAccessorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acl.token(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteAclTokenTokenAccessor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.acl.token>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.acl.token>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.acl.token>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.acl.token>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.acl.token>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteAclTokenTokenAccessorMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAclTokenOnetimeMutationKey() {
  return ['acl', '/acl/token/onetime', 'POST'] as const
}

export function getPostAclTokenOnetimeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.acl.token.onetime.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.acl.token.onetime.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.acl.token.onetime.post>[0]
      options?: Parameters<typeof client.acl.token.onetime.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAclTokenOnetimeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acl.token.onetime.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAclTokenOnetime<
  TError = Exclude<Awaited<ReturnType<typeof client.acl.token.onetime.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.acl.token.onetime.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.acl.token.onetime.post>[0]
          options?: Parameters<typeof client.acl.token.onetime.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAclTokenOnetimeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostAclTokenOnetimeExchangeMutationKey() {
  return ['acl', '/acl/token/onetime/exchange', 'POST'] as const
}

export function getPostAclTokenOnetimeExchangeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.acl.token.onetime.exchange.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.acl.token.onetime.exchange.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.acl.token.onetime.exchange.post>[0]
      options?: Parameters<typeof client.acl.token.onetime.exchange.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAclTokenOnetimeExchangeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.acl.token.onetime.exchange.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAclTokenOnetimeExchange<
  TError = Exclude<
    Awaited<ReturnType<typeof client.acl.token.onetime.exchange.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.acl.token.onetime.exchange.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.acl.token.onetime.exchange.post>[0]
          options?: Parameters<typeof client.acl.token.onetime.exchange.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAclTokenOnetimeExchangeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAclTokensQueryKey(options?: Parameters<typeof client.acl.tokens.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['acl', '/acl/tokens', keyArgs] as const
}

export function getAclTokensQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.acl.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.tokens.get>>['error'], null>,
>(options?: Parameters<typeof client.acl.tokens.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.acl.tokens.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAclTokensQueryKey>
  >({
    queryKey: getAclTokensQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.acl.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAclTokens<
  TData = Extract<Awaited<ReturnType<typeof client.acl.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.acl.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAclTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.acl.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAclTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAclTokens<
  TData = Extract<Awaited<ReturnType<typeof client.acl.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.acl.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.acl.tokens.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAclTokensQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.acl.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAclTokensQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAllocationAllocIDQueryKey(
  params: Parameters<typeof client.allocation>[0],
  options?: Parameters<ReturnType<typeof client.allocation>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocation', '/allocation/{allocID}', params, keyArgs] as const
}

export function getAllocationAllocIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.allocation>[0],
  options?: Parameters<ReturnType<typeof client.allocation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAllocationAllocIDQueryKey>
  >({
    queryKey: getAllocationAllocIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .allocation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAllocationAllocID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.allocation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationAllocIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.allocation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAllocationAllocIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAllocationAllocID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.allocation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allocation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationAllocIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.allocation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAllocationAllocIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getAllocationAllocIDServicesQueryKey(
  params: Parameters<typeof client.allocation>[0],
  options?: Parameters<ReturnType<typeof client.allocation>['services']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocation', '/allocation/{allocID}/services', params, keyArgs] as const
}

export function getAllocationAllocIDServicesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocation>[0],
  options?: Parameters<ReturnType<typeof client.allocation>['services']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getAllocationAllocIDServicesQueryKey>
  >({
    queryKey: getAllocationAllocIDServicesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .allocation(params)
        .services.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useAllocationAllocIDServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationAllocIDServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.allocation>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getAllocationAllocIDServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseAllocationAllocIDServices<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.allocation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allocation>['services']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationAllocIDServicesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.allocation>['services']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getAllocationAllocIDServicesQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostAllocationAllocIDStopMutationKey() {
  return ['allocation', '/allocation/{allocID}/stop', 'POST'] as const
}

export function getPostAllocationAllocIDStopMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.allocation>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.allocation>['stop']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.allocation>['stop']['post']>[0]
      options?: Parameters<ReturnType<typeof client.allocation>['stop']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAllocationAllocIDStopMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.allocation(params).stop.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostAllocationAllocIDStop<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.allocation>['stop']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.allocation>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.allocation>['stop']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.allocation>['stop']['post']>[0]
          options?: Parameters<ReturnType<typeof client.allocation>['stop']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostAllocationAllocIDStopMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getAllocationsQueryKey(options?: Parameters<typeof client.allocations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['allocations', '/allocations', keyArgs] as const
}

export function getAllocationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(options?: Parameters<typeof client.allocations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getAllocationsQueryKey>
  >({
    queryKey: getAllocationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.allocations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useAllocations<
  TData = Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.allocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseAllocations<
  TData = Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.allocations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.allocations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.allocations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getAllocationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeploymentDeploymentIDQueryKey(
  params: Parameters<typeof client.deployment>[0],
  options?: Parameters<ReturnType<typeof client.deployment>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deployment', '/deployment/{deploymentID}', params, keyArgs] as const
}

export function getDeploymentDeploymentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deployment>[0],
  options?: Parameters<ReturnType<typeof client.deployment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentDeploymentIDQueryKey>
  >({
    queryKey: getDeploymentDeploymentIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .deployment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentDeploymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deployment>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentDeploymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deployment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentDeploymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentDeploymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.deployment>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentDeploymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deployment>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentDeploymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeploymentAllocationHealthDeploymentIDMutationKey() {
  return ['deployment', '/deployment/allocation-health/{deploymentID}', 'POST'] as const
}

export function getPostDeploymentAllocationHealthDeploymentIDMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.deployment)['allocation-health']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.deployment)['allocation-health']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.deployment)['allocation-health']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.deployment)['allocation-health']>['post']>[0]
      options?: Parameters<ReturnType<(typeof client.deployment)['allocation-health']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentAllocationHealthDeploymentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployment['allocation-health'](params).post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentAllocationHealthDeploymentID<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.deployment)['allocation-health']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.deployment)['allocation-health']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.deployment)['allocation-health']>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client.deployment)['allocation-health']>['post']>[0]
          options?: Parameters<
            ReturnType<(typeof client.deployment)['allocation-health']>['post']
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
  const mutationDefaults = getPostDeploymentAllocationHealthDeploymentIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeploymentAllocationsDeploymentIDQueryKey(
  params: Parameters<typeof client.deployment.allocations>[0],
  options?: Parameters<ReturnType<typeof client.deployment.allocations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deployment', '/deployment/allocations/{deploymentID}', params, keyArgs] as const
}

export function getDeploymentAllocationsDeploymentIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deployment.allocations>[0],
  options?: Parameters<ReturnType<typeof client.deployment.allocations>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentAllocationsDeploymentIDQueryKey>
  >({
    queryKey: getDeploymentAllocationsDeploymentIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deployment
        .allocations(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDeploymentAllocationsDeploymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deployment.allocations>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentAllocationsDeploymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deployment.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDeploymentAllocationsDeploymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDeploymentAllocationsDeploymentID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.deployment.allocations>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment.allocations>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentAllocationsDeploymentIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.deployment.allocations>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDeploymentAllocationsDeploymentIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDeploymentFailDeploymentIDMutationKey() {
  return ['deployment', '/deployment/fail/{deploymentID}', 'POST'] as const
}

export function getPostDeploymentFailDeploymentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.fail>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deployment.fail>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployment.fail>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.deployment.fail>['post']>[0]
      options?: Parameters<ReturnType<typeof client.deployment.fail>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentFailDeploymentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployment.fail(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentFailDeploymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.fail>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deployment.fail>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment.fail>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.deployment.fail>['post']>[0]
          options?: Parameters<ReturnType<typeof client.deployment.fail>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploymentFailDeploymentIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeploymentPauseDeploymentIDMutationKey() {
  return ['deployment', '/deployment/pause/{deploymentID}', 'POST'] as const
}

export function getPostDeploymentPauseDeploymentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.pause>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deployment.pause>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployment.pause>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deployment.pause>['post']>[0]
      options?: Parameters<ReturnType<typeof client.deployment.pause>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentPauseDeploymentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployment.pause(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentPauseDeploymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.pause>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deployment.pause>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment.pause>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.deployment.pause>['post']>[0]
          options?: Parameters<ReturnType<typeof client.deployment.pause>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploymentPauseDeploymentIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeploymentPromoteDeploymentIDMutationKey() {
  return ['deployment', '/deployment/promote/{deploymentID}', 'POST'] as const
}

export function getPostDeploymentPromoteDeploymentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.promote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deployment.promote>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployment.promote>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deployment.promote>['post']>[0]
      options?: Parameters<ReturnType<typeof client.deployment.promote>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentPromoteDeploymentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployment.promote(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentPromoteDeploymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.promote>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deployment.promote>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment.promote>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.deployment.promote>['post']>[0]
          options?: Parameters<ReturnType<typeof client.deployment.promote>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploymentPromoteDeploymentIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDeploymentUnblockDeploymentIDMutationKey() {
  return ['deployment', '/deployment/unblock/{deploymentID}', 'POST'] as const
}

export function getPostDeploymentUnblockDeploymentIDMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.unblock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.deployment.unblock>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.deployment.unblock>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.deployment.unblock>['post']>[0]
      options?: Parameters<ReturnType<typeof client.deployment.unblock>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDeploymentUnblockDeploymentIDMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.deployment.unblock(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDeploymentUnblockDeploymentID<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.deployment.unblock>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.deployment.unblock>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.deployment.unblock>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.deployment.unblock>['post']>[0]
          options?: Parameters<ReturnType<typeof client.deployment.unblock>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDeploymentUnblockDeploymentIDMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeploymentsQueryKey(options?: Parameters<typeof client.deployments.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['deployments', '/deployments', keyArgs] as const
}

export function getDeploymentsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deployments.get>>['error'], null>,
>(options?: Parameters<typeof client.deployments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDeploymentsQueryKey>
  >({
    queryKey: getDeploymentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDeployments<
  TData = Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDeployments<
  TData = Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.deployments.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDeploymentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEvaluationEvalIDQueryKey(
  params: Parameters<typeof client.evaluation>[0],
  options?: Parameters<ReturnType<typeof client.evaluation>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['evaluation', '/evaluation/{evalID}', params, keyArgs] as const
}

export function getEvaluationEvalIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.evaluation>[0],
  options?: Parameters<ReturnType<typeof client.evaluation>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvaluationEvalIDQueryKey>
  >({
    queryKey: getEvaluationEvalIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .evaluation(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvaluationEvalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.evaluation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvaluationEvalIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evaluation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvaluationEvalIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvaluationEvalID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.evaluation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.evaluation>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvaluationEvalIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evaluation>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvaluationEvalIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getEvaluationEvalIDAllocationsQueryKey(
  params: Parameters<typeof client.evaluation>[0],
  options?: Parameters<ReturnType<typeof client.evaluation>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['evaluation', '/evaluation/{evalID}/allocations', params, keyArgs] as const
}

export function getEvaluationEvalIDAllocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evaluation>[0],
  options?: Parameters<ReturnType<typeof client.evaluation>['allocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEvaluationEvalIDAllocationsQueryKey>
  >({
    queryKey: getEvaluationEvalIDAllocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .evaluation(params)
        .allocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useEvaluationEvalIDAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evaluation>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvaluationEvalIDAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evaluation>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getEvaluationEvalIDAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseEvaluationEvalIDAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.evaluation>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.evaluation>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getEvaluationEvalIDAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.evaluation>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getEvaluationEvalIDAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getEvaluationsQueryKey(options?: Parameters<typeof client.evaluations.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['evaluations', '/evaluations', keyArgs] as const
}

export function getEvaluationsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.evaluations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.evaluations.get>>['error'], null>,
>(options?: Parameters<typeof client.evaluations.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.evaluations.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEvaluationsQueryKey>
  >({
    queryKey: getEvaluationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.evaluations.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEvaluations<
  TData = Extract<Awaited<ReturnType<typeof client.evaluations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.evaluations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.evaluations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvaluationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.evaluations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEvaluationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEvaluations<
  TData = Extract<Awaited<ReturnType<typeof client.evaluations.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.evaluations.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.evaluations.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEvaluationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.evaluations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEvaluationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobJobNameQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}', params, keyArgs] as const
}

export function getJobJobNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameQueryKey>
  >({
    queryKey: getJobJobNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobJobNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobJobName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.job>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobJobNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostJobJobNameMutationKey() {
  return ['job', '/job/{jobName}', 'POST'] as const
}

export function getPostJobJobNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.job>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.job>['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.job>['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteJobJobNameMutationKey() {
  return ['job', '/job/{jobName}', 'DELETE'] as const
}

export function getDeleteJobJobNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.job>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.job>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.job>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteJobJobNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteJobJobName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.job>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.job>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.job>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteJobJobNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobJobNameAllocationsQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}/allocations', params, keyArgs] as const
}

export function getJobJobNameAllocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['allocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameAllocationsQueryKey>
  >({
    queryKey: getJobJobNameAllocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .allocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobNameAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJobJobNameAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJobJobNameAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJobJobNameAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getJobJobNameDeploymentQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['deployment']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}/deployment', params, keyArgs] as const
}

export function getJobJobNameDeploymentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['deployment']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameDeploymentQueryKey>
  >({
    queryKey: getJobJobNameDeploymentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .deployment.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobNameDeployment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameDeploymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['deployment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJobJobNameDeploymentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJobJobNameDeployment<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['deployment']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameDeploymentQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['deployment']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJobJobNameDeploymentQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getJobJobNameDeploymentsQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['deployments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}/deployments', params, keyArgs] as const
}

export function getJobJobNameDeploymentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['deployments']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameDeploymentsQueryKey>
  >({
    queryKey: getJobJobNameDeploymentsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .deployments.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobNameDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJobJobNameDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJobJobNameDeployments<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['deployments']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameDeploymentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['deployments']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJobJobNameDeploymentsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostJobJobNameDispatchMutationKey() {
  return ['job', '/job/{jobName}/dispatch', 'POST'] as const
}

export function getPostJobJobNameDispatchMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['dispatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['dispatch']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.job>['dispatch']['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['dispatch']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNameDispatchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).dispatch.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobNameDispatch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['dispatch']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['dispatch']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.job>['dispatch']['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['dispatch']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNameDispatchMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobJobNameEvaluateMutationKey() {
  return ['job', '/job/{jobName}/evaluate', 'POST'] as const
}

export function getPostJobJobNameEvaluateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['evaluate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.job>['evaluate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['evaluate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNameEvaluateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).evaluate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobNameEvaluate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['evaluate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.job>['evaluate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['evaluate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNameEvaluateMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobJobNameEvaluationsQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['evaluations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}/evaluations', params, keyArgs] as const
}

export function getJobJobNameEvaluationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['evaluations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameEvaluationsQueryKey>
  >({
    queryKey: getJobJobNameEvaluationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .evaluations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobNameEvaluations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameEvaluationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['evaluations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getJobJobNameEvaluationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseJobJobNameEvaluations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['evaluations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameEvaluationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['evaluations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getJobJobNameEvaluationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostJobJobNamePeriodicForceMutationKey() {
  return ['job', '/job/{jobName}/periodic/force', 'POST'] as const
}

export function getPostJobJobNamePeriodicForceMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['periodic']['force']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['periodic']['force']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.job>['periodic']['force']['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['periodic']['force']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNamePeriodicForceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).periodic.force.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobNamePeriodicForce<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['periodic']['force']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['periodic']['force']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.job>['periodic']['force']['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['periodic']['force']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNamePeriodicForceMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobJobNamePlanMutationKey() {
  return ['job', '/job/{jobName}/plan', 'POST'] as const
}

export function getPostJobJobNamePlanMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['plan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['plan']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.job>['plan']['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['plan']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNamePlanMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).plan.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobNamePlan<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['plan']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['plan']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.job>['plan']['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['plan']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNamePlanMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobJobNameRevertMutationKey() {
  return ['job', '/job/{jobName}/revert', 'POST'] as const
}

export function getPostJobJobNameRevertMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['revert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['revert']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.job>['revert']['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['revert']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNameRevertMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).revert.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobNameRevert<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['revert']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['revert']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.job>['revert']['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['revert']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNameRevertMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobJobNameScaleQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['scale']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}/scale', params, keyArgs] as const
}

export function getJobJobNameScaleQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['scale']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameScaleQueryKey>
  >({
    queryKey: getJobJobNameScaleQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .scale.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobNameScale<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameScaleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['scale']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobJobNameScaleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobJobNameScale<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['scale']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameScaleQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['scale']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobJobNameScaleQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostJobJobNameScaleMutationKey() {
  return ['job', '/job/{jobName}/scale', 'POST'] as const
}

export function getPostJobJobNameScaleMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['scale']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.job>['scale']['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['scale']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNameScaleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).scale.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobNameScale<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['scale']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['scale']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.job>['scale']['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['scale']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNameScaleMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobJobNameStableMutationKey() {
  return ['job', '/job/{jobName}/stable', 'POST'] as const
}

export function getPostJobJobNameStableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['stable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.job>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['stable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.job>['stable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.job>['stable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobJobNameStableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.job(params).stable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobJobNameStable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['stable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['stable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.job>['stable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.job>['stable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobJobNameStableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getJobJobNameSummaryQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['summary']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}/summary', params, keyArgs] as const
}

export function getJobJobNameSummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['summary']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameSummaryQueryKey>
  >({
    queryKey: getJobJobNameSummaryQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .summary.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobNameSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobJobNameSummaryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobJobNameSummary<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['summary']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameSummaryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['summary']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobJobNameSummaryQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobJobNameVersionsQueryKey(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['job', '/job/{jobName}/versions', params, keyArgs] as const
}

export function getJobJobNameVersionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: Parameters<ReturnType<typeof client.job>['versions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getJobJobNameVersionsQueryKey>
  >({
    queryKey: getJobJobNameVersionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .job(params)
        .versions.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useJobJobNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobJobNameVersionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobJobNameVersions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.job>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.job>['versions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getJobJobNameVersionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.job>['versions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobJobNameVersionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getJobsQueryKey(options?: Parameters<typeof client.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jobs', '/jobs', keyArgs] as const
}

export function getJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJobsQueryKey>
  >({
    queryKey: getJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseJobs<
  TData = Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostJobsMutationKey() {
  return ['jobs', '/jobs', 'POST'] as const
}

export function getPostJobsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.post>[0]
      options?: Parameters<typeof client.jobs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobs<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jobs.post>[0]
          options?: Parameters<typeof client.jobs.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostJobsParseMutationKey() {
  return ['jobs', '/jobs/parse', 'POST'] as const
}

export function getPostJobsParseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.jobs.parse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.jobs.parse.post>[0]
      options?: Parameters<typeof client.jobs.parse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostJobsParseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.jobs.parse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostJobsParse<
  TError = Exclude<Awaited<ReturnType<typeof client.jobs.parse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.jobs.parse.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.jobs.parse.post>[0]
          options?: Parameters<typeof client.jobs.parse.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostJobsParseMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetricsQueryKey(options?: Parameters<typeof client.metrics.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['metrics', '/metrics', keyArgs] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostNamespaceMutationKey() {
  return ['namespace', '/namespace', 'POST'] as const
}

export function getPostNamespaceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.namespace.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.namespace.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.namespace.post>[0]
      options?: Parameters<typeof client.namespace.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespaceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespace.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespace<
  TError = Exclude<Awaited<ReturnType<typeof client.namespace.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.namespace.post>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.namespace.post>[0]
          options?: Parameters<typeof client.namespace.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNamespaceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNamespaceNamespaceNameQueryKey(
  params: Parameters<typeof client.namespace>[0],
  options?: Parameters<ReturnType<typeof client.namespace>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespace', '/namespace/{namespaceName}', params, keyArgs] as const
}

export function getNamespaceNamespaceNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.namespace>[0],
  options?: Parameters<ReturnType<typeof client.namespace>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNamespaceNamespaceNameQueryKey>
  >({
    queryKey: getNamespaceNamespaceNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .namespace(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNamespaceNamespaceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.namespace>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespaceNamespaceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespace>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNamespaceNamespaceNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNamespaceNamespaceName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.namespace>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespace>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNamespaceNamespaceNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.namespace>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNamespaceNamespaceNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNamespaceNamespaceNameMutationKey() {
  return ['namespace', '/namespace/{namespaceName}', 'POST'] as const
}

export function getPostNamespaceNamespaceNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.namespace>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespace>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespace>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.namespace>['post']>[0]
      options?: Parameters<ReturnType<typeof client.namespace>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNamespaceNamespaceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespace(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNamespaceNamespaceName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.namespace>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespace>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespace>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.namespace>['post']>[0]
          options?: Parameters<ReturnType<typeof client.namespace>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNamespaceNamespaceNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteNamespaceNamespaceNameMutationKey() {
  return ['namespace', '/namespace/{namespaceName}', 'DELETE'] as const
}

export function getDeleteNamespaceNamespaceNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespace>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.namespace>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.namespace>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.namespace>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.namespace>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteNamespaceNamespaceNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.namespace(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteNamespaceNamespaceName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.namespace>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.namespace>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.namespace>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.namespace>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.namespace>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteNamespaceNamespaceNameMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNamespacesQueryKey(options?: Parameters<typeof client.namespaces.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['namespaces', '/namespaces', keyArgs] as const
}

export function getNamespacesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.namespaces.get>>['error'], null>,
>(options?: Parameters<typeof client.namespaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamespacesQueryKey>
  >({
    queryKey: getNamespacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.namespaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNamespaces<
  TData = Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNamespaces<
  TData = Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.namespaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.namespaces.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNamespacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.namespaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNamespacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeNodeIdQueryKey(
  params: Parameters<typeof client.node>[0],
  options?: Parameters<ReturnType<typeof client.node>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/{nodeId}', params, keyArgs] as const
}

export function getNodeNodeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.node>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.node>[0],
  options?: Parameters<ReturnType<typeof client.node>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.node>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNodeIdQueryKey>
  >({
    queryKey: getNodeNodeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .node(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.node>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.node>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodeNodeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodeNodeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.node>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.node>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNodeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodeNodeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getNodeNodeIdAllocationsQueryKey(
  params: Parameters<typeof client.node>[0],
  options?: Parameters<ReturnType<typeof client.node>['allocations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['node', '/node/{nodeId}/allocations', params, keyArgs] as const
}

export function getNodeNodeIdAllocationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node>[0],
  options?: Parameters<ReturnType<typeof client.node>['allocations']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getNodeNodeIdAllocationsQueryKey>
  >({
    queryKey: getNodeNodeIdAllocationsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .node(params)
        .allocations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useNodeNodeIdAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNodeIdAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getNodeNodeIdAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseNodeNodeIdAllocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.node>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node>['allocations']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getNodeNodeIdAllocationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.node>['allocations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getNodeNodeIdAllocationsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostNodeNodeIdDrainMutationKey() {
  return ['node', '/node/{nodeId}/drain', 'POST'] as const
}

export function getPostNodeNodeIdDrainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['drain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.node>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node>['drain']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.node>['drain']['post']>[0]
      options?: Parameters<ReturnType<typeof client.node>['drain']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodeNodeIdDrainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.node(params).drain.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodeNodeIdDrain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['drain']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.node>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node>['drain']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.node>['drain']['post']>[0]
          options?: Parameters<ReturnType<typeof client.node>['drain']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodeNodeIdDrainMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodeNodeIdEligibilityMutationKey() {
  return ['node', '/node/{nodeId}/eligibility', 'POST'] as const
}

export function getPostNodeNodeIdEligibilityMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['eligibility']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.node>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node>['eligibility']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.node>['eligibility']['post']>[0]
      options?: Parameters<ReturnType<typeof client.node>['eligibility']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodeNodeIdEligibilityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.node(params).eligibility.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodeNodeIdEligibility<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['eligibility']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.node>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node>['eligibility']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.node>['eligibility']['post']>[0]
          options?: Parameters<ReturnType<typeof client.node>['eligibility']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodeNodeIdEligibilityMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostNodeNodeIdPurgeMutationKey() {
  return ['node', '/node/{nodeId}/purge', 'POST'] as const
}

export function getPostNodeNodeIdPurgeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.node>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.node>['purge']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.node>['purge']['post']>[0]
      options?: Parameters<ReturnType<typeof client.node>['purge']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostNodeNodeIdPurgeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.node(params).purge.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostNodeNodeIdPurge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.node>['purge']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.node>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.node>['purge']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.node>['purge']['post']>[0]
          options?: Parameters<ReturnType<typeof client.node>['purge']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostNodeNodeIdPurgeMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNodesQueryKey(options?: Parameters<typeof client.nodes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nodes', '/nodes', keyArgs] as const
}

export function getNodesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(options?: Parameters<typeof client.nodes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNodesQueryKey>
  >({
    queryKey: getNodesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nodes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNodes<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNodes<
  TData = Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nodes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.nodes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNodesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nodes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNodesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOperatorAutopilotConfigurationQueryKey(
  options?: Parameters<typeof client.operator.autopilot.configuration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['operator', '/operator/autopilot/configuration', keyArgs] as const
}

export function getOperatorAutopilotConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.operator.autopilot.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperatorAutopilotConfigurationQueryKey>
  >({
    queryKey: getOperatorAutopilotConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operator.autopilot.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperatorAutopilotConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorAutopilotConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.autopilot.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOperatorAutopilotConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOperatorAutopilotConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.autopilot.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorAutopilotConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.autopilot.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOperatorAutopilotConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutOperatorAutopilotConfigurationMutationKey() {
  return ['operator', '/operator/autopilot/configuration', 'PUT'] as const
}

export function getPutOperatorAutopilotConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.operator.autopilot.configuration.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.operator.autopilot.configuration.put>[0]
      options?: Parameters<typeof client.operator.autopilot.configuration.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutOperatorAutopilotConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operator.autopilot.configuration.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutOperatorAutopilotConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.autopilot.configuration.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.autopilot.configuration.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.operator.autopilot.configuration.put>[0]
          options?: Parameters<typeof client.operator.autopilot.configuration.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutOperatorAutopilotConfigurationMutationOptions<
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

export function getOperatorAutopilotHealthQueryKey(
  options?: Parameters<typeof client.operator.autopilot.health.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['operator', '/operator/autopilot/health', keyArgs] as const
}

export function getOperatorAutopilotHealthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.autopilot.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operator.autopilot.health.get>>['error'], null>,
>(options?: Parameters<typeof client.operator.autopilot.health.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.operator.autopilot.health.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperatorAutopilotHealthQueryKey>
  >({
    queryKey: getOperatorAutopilotHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operator.autopilot.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperatorAutopilotHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.autopilot.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operator.autopilot.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.autopilot.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorAutopilotHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.autopilot.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOperatorAutopilotHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperatorAutopilotHealth<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.autopilot.health.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.operator.autopilot.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.autopilot.health.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorAutopilotHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.autopilot.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOperatorAutopilotHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOperatorRaftConfigurationQueryKey(
  options?: Parameters<typeof client.operator.raft.configuration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['operator', '/operator/raft/configuration', keyArgs] as const
}

export function getOperatorRaftConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.raft.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.raft.configuration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.operator.raft.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.operator.raft.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperatorRaftConfigurationQueryKey>
  >({
    queryKey: getOperatorRaftConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operator.raft.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperatorRaftConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.raft.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.raft.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.raft.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorRaftConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.raft.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getOperatorRaftConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseOperatorRaftConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.raft.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.raft.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.raft.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorRaftConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.raft.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getOperatorRaftConfigurationQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteOperatorRaftPeerMutationKey() {
  return ['operator', '/operator/raft/peer', 'DELETE'] as const
}

export function getDeleteOperatorRaftPeerMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.operator.raft.peer.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.operator.raft.peer.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.operator.raft.peer.delete>[0]
      options?: Parameters<typeof client.operator.raft.peer.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteOperatorRaftPeerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operator.raft.peer.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteOperatorRaftPeer<
  TError = Exclude<Awaited<ReturnType<typeof client.operator.raft.peer.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.raft.peer.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.operator.raft.peer.delete>[0]
          options?: Parameters<typeof client.operator.raft.peer.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteOperatorRaftPeerMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getOperatorSchedulerConfigurationQueryKey(
  options?: Parameters<typeof client.operator.scheduler.configuration.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['operator', '/operator/scheduler/configuration', keyArgs] as const
}

export function getOperatorSchedulerConfigurationQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.operator.scheduler.configuration.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOperatorSchedulerConfigurationQueryKey>
  >({
    queryKey: getOperatorSchedulerConfigurationQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.operator.scheduler.configuration.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOperatorSchedulerConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorSchedulerConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.scheduler.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOperatorSchedulerConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOperatorSchedulerConfiguration<
  TData = Extract<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.scheduler.configuration.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOperatorSchedulerConfigurationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.operator.scheduler.configuration.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOperatorSchedulerConfigurationQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostOperatorSchedulerConfigurationMutationKey() {
  return ['operator', '/operator/scheduler/configuration', 'POST'] as const
}

export function getPostOperatorSchedulerConfigurationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.operator.scheduler.configuration.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.operator.scheduler.configuration.post>[0]
      options?: Parameters<typeof client.operator.scheduler.configuration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOperatorSchedulerConfigurationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.operator.scheduler.configuration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOperatorSchedulerConfiguration<
  TError = Exclude<
    Awaited<ReturnType<typeof client.operator.scheduler.configuration.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.operator.scheduler.configuration.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.operator.scheduler.configuration.post>[0]
          options?: Parameters<typeof client.operator.scheduler.configuration.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostOperatorSchedulerConfigurationMutationOptions<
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

export function getPluginCsiPluginIDQueryKey(
  params: Parameters<typeof client.plugin.csi>[0],
  options?: Parameters<ReturnType<typeof client.plugin.csi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugin', '/plugin/csi/{pluginID}', params, keyArgs] as const
}

export function getPluginCsiPluginIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugin.csi>[0],
  options?: Parameters<ReturnType<typeof client.plugin.csi>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPluginCsiPluginIDQueryKey>
  >({
    queryKey: getPluginCsiPluginIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugin
        .csi(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePluginCsiPluginID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugin.csi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPluginCsiPluginIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugin.csi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPluginCsiPluginIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePluginCsiPluginID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.plugin.csi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.plugin.csi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPluginCsiPluginIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.plugin.csi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPluginCsiPluginIDQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPluginsQueryKey(options?: Parameters<typeof client.plugins.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['plugins', '/plugins', keyArgs] as const
}

export function getPluginsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(options?: Parameters<typeof client.plugins.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPluginsQueryKey>
  >({
    queryKey: getPluginsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.plugins.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePlugins<
  TData = Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.plugins.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.plugins.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPluginsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.plugins.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPluginsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostQuotaMutationKey() {
  return ['quota', '/quota', 'POST'] as const
}

export function getPostQuotaMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.quota.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.quota.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.quota.post>[0]
      options?: Parameters<typeof client.quota.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quota.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuota<
  TError = Exclude<Awaited<ReturnType<typeof client.quota.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.quota.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.quota.post>[0]
          options?: Parameters<typeof client.quota.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotaMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuotaSpecNameQueryKey(
  params: Parameters<typeof client.quota>[0],
  options?: Parameters<ReturnType<typeof client.quota>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quota', '/quota/{specName}', params, keyArgs] as const
}

export function getQuotaSpecNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quota>[0],
  options?: Parameters<ReturnType<typeof client.quota>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotaSpecNameQueryKey>
  >({
    queryKey: getQuotaSpecNameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .quota(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useQuotaSpecName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quota>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotaSpecNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quota>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotaSpecNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotaSpecName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.quota>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quota>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getQuotaSpecNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.quota>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotaSpecNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostQuotaSpecNameMutationKey() {
  return ['quota', '/quota/{specName}', 'POST'] as const
}

export function getPostQuotaSpecNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quota>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.quota>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.quota>['post']>[0]
      options?: Parameters<ReturnType<typeof client.quota>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostQuotaSpecNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quota(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostQuotaSpecName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quota>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quota>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.quota>['post']>[0]
          options?: Parameters<ReturnType<typeof client.quota>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostQuotaSpecNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteQuotaSpecNameMutationKey() {
  return ['quota', '/quota/{specName}', 'DELETE'] as const
}

export function getDeleteQuotaSpecNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.quota>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.quota>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.quota>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.quota>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteQuotaSpecNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.quota(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteQuotaSpecName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.quota>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.quota>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.quota>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.quota>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.quota>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteQuotaSpecNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getQuotasQueryKey(options?: Parameters<typeof client.quotas.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['quotas', '/quotas', keyArgs] as const
}

export function getQuotasQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.quotas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotas.get>>['error'], null>,
>(options?: Parameters<typeof client.quotas.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.quotas.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getQuotasQueryKey>
  >({
    queryKey: getQuotasQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.quotas.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useQuotas<
  TData = Extract<Awaited<ReturnType<typeof client.quotas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quotas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getQuotasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseQuotas<
  TData = Extract<Awaited<ReturnType<typeof client.quotas.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.quotas.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.quotas.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getQuotasQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.quotas.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getQuotasQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRegionsQueryKey() {
  return ['regions', '/regions'] as const
}

export function getRegionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(options?: Parameters<typeof client.regions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRegionsQueryKey>
  >({
    queryKey: getRegionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.regions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRegions<
  TData = Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.regions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.regions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getRegionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.regions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRegionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScalingPoliciesQueryKey(
  options?: Parameters<typeof client.scaling.policies.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scaling', '/scaling/policies', keyArgs] as const
}

export function getScalingPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.scaling.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scaling.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.scaling.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.scaling.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScalingPoliciesQueryKey>
  >({
    queryKey: getScalingPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scaling.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useScalingPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.scaling.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scaling.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scaling.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScalingPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scaling.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScalingPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScalingPolicies<
  TData = Extract<Awaited<ReturnType<typeof client.scaling.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.scaling.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.scaling.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getScalingPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.scaling.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScalingPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getScalingPolicyPolicyIDQueryKey(
  params: Parameters<typeof client.scaling.policy>[0],
  options?: Parameters<ReturnType<typeof client.scaling.policy>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['scaling', '/scaling/policy/{policyID}', params, keyArgs] as const
}

export function getScalingPolicyPolicyIDQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scaling.policy>[0],
  options?: Parameters<ReturnType<typeof client.scaling.policy>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getScalingPolicyPolicyIDQueryKey>
  >({
    queryKey: getScalingPolicyPolicyIDQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.scaling
        .policy(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScalingPolicyPolicyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scaling.policy>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScalingPolicyPolicyIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scaling.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getScalingPolicyPolicyIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseScalingPolicyPolicyID<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.scaling.policy>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scaling.policy>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScalingPolicyPolicyIDQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scaling.policy>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getScalingPolicyPolicyIDQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSearchMutationKey() {
  return ['search', '/search', 'POST'] as const
}

export function getPostSearchMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.post>[0]
      options?: Parameters<typeof client.search.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.search.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.search.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.search.post>[0]
          options?: Parameters<typeof client.search.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSearchFuzzyMutationKey() {
  return ['search', '/search/fuzzy', 'POST'] as const
}

export function getPostSearchFuzzyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.search.fuzzy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.search.fuzzy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.search.fuzzy.post>[0]
      options?: Parameters<typeof client.search.fuzzy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSearchFuzzyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.search.fuzzy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSearchFuzzy<
  TError = Exclude<Awaited<ReturnType<typeof client.search.fuzzy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.search.fuzzy.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.search.fuzzy.post>[0]
          options?: Parameters<typeof client.search.fuzzy.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSearchFuzzyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStatusLeaderQueryKey(options?: Parameters<typeof client.status.leader.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status', '/status/leader', keyArgs] as const
}

export function getStatusLeaderQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.leader.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.leader.get>>['error'], null>,
>(options?: Parameters<typeof client.status.leader.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.leader.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusLeaderQueryKey>
  >({
    queryKey: getStatusLeaderQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.leader.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatusLeader<
  TData = Extract<Awaited<ReturnType<typeof client.status.leader.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.leader.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.leader.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusLeaderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.leader.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusLeaderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatusLeader<
  TData = Extract<Awaited<ReturnType<typeof client.status.leader.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.leader.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.leader.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusLeaderQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.leader.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusLeaderQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getStatusPeersQueryKey(options?: Parameters<typeof client.status.peers.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['status', '/status/peers', keyArgs] as const
}

export function getStatusPeersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.status.peers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.peers.get>>['error'], null>,
>(options?: Parameters<typeof client.status.peers.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.status.peers.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getStatusPeersQueryKey>
  >({
    queryKey: getStatusPeersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.status.peers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useStatusPeers<
  TData = Extract<Awaited<ReturnType<typeof client.status.peers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.peers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.peers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusPeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getStatusPeersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseStatusPeers<
  TData = Extract<Awaited<ReturnType<typeof client.status.peers.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.status.peers.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.status.peers.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getStatusPeersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.status.peers.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getStatusPeersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutSystemGcMutationKey() {
  return ['system', '/system/gc', 'PUT'] as const
}

export function getPutSystemGcMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.system.gc.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.system.gc.put>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.system.gc.put>[0]
      options?: Parameters<typeof client.system.gc.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSystemGcMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.gc.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSystemGc<
  TError = Exclude<Awaited<ReturnType<typeof client.system.gc.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.system.gc.put>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.system.gc.put>[0]
          options?: Parameters<typeof client.system.gc.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSystemGcMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPutSystemReconcileSummariesMutationKey() {
  return ['system', '/system/reconcile/summaries', 'PUT'] as const
}

export function getPutSystemReconcileSummariesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.reconcile.summaries.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.reconcile.summaries.put>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.system.reconcile.summaries.put>[0]
      options?: Parameters<typeof client.system.reconcile.summaries.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutSystemReconcileSummariesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.reconcile.summaries.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutSystemReconcileSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.system.reconcile.summaries.put>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.system.reconcile.summaries.put>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.system.reconcile.summaries.put>[0]
          options?: Parameters<typeof client.system.reconcile.summaries.put>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutSystemReconcileSummariesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostValidateJobMutationKey() {
  return ['validate', '/validate/job', 'POST'] as const
}

export function getPostValidateJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validate.job.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validate.job.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.validate.job.post>[0]
      options?: Parameters<typeof client.validate.job.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validate.job.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostValidateJob<
  TError = Exclude<Awaited<ReturnType<typeof client.validate.job.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.validate.job.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.validate.job.post>[0]
          options?: Parameters<typeof client.validate.job.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostValidateJobMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVarPathQueryKey(
  params: Parameters<typeof client.var>[0],
  options?: Parameters<ReturnType<typeof client.var>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['var', '/var/{path}', params, keyArgs] as const
}

export function getVarPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.var>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.var>[0],
  options?: Parameters<ReturnType<typeof client.var>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.var>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVarPathQueryKey>
  >({
    queryKey: getVarPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .var(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVarPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.var>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.var>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.var>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.var>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVarPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVarPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.var>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.var>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.var>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.var>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVarPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutVarPathMutationKey() {
  return ['var', '/var/{path}', 'PUT'] as const
}

export function getPutVarPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.var>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.var>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.var>['put']>[0]
      options?: Parameters<ReturnType<typeof client.var>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutVarPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.var(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutVarPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.var>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.var>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.var>['put']>[0]
          options?: Parameters<ReturnType<typeof client.var>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutVarPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVarPathMutationKey() {
  return ['var', '/var/{path}', 'POST'] as const
}

export function getPostVarPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.var>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.var>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.var>['post']>[0]
      options?: Parameters<ReturnType<typeof client.var>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVarPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.var(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVarPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.var>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.var>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.var>['post']>[0]
          options?: Parameters<ReturnType<typeof client.var>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVarPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVarPathMutationKey() {
  return ['var', '/var/{path}', 'DELETE'] as const
}

export function getDeleteVarPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.var>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.var>['delete']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.var>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.var>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVarPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.var(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVarPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.var>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.var>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.var>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.var>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.var>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVarPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVarsQueryKey(options?: Parameters<typeof client.vars.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['vars', '/vars', keyArgs] as const
}

export function getVarsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.vars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vars.get>>['error'], null>,
>(options?: Parameters<typeof client.vars.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.vars.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVarsQueryKey>
  >({
    queryKey: getVarsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.vars.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVars<
  TData = Extract<Awaited<ReturnType<typeof client.vars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVars<
  TData = Extract<Awaited<ReturnType<typeof client.vars.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.vars.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.vars.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVarsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.vars.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVarsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVolumeCsiVolumeIdQueryKey(
  params: Parameters<typeof client.volume.csi>[0],
  options?: Parameters<ReturnType<typeof client.volume.csi>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volume', '/volume/csi/{volumeId}', params, keyArgs] as const
}

export function getVolumeCsiVolumeIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volume.csi>[0],
  options?: Parameters<ReturnType<typeof client.volume.csi>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getVolumeCsiVolumeIdQueryKey>
  >({
    queryKey: getVolumeCsiVolumeIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volume
        .csi(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useVolumeCsiVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volume.csi>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVolumeCsiVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volume.csi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVolumeCsiVolumeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVolumeCsiVolumeId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.volume.csi>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.volume.csi>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getVolumeCsiVolumeIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.volume.csi>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVolumeCsiVolumeIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVolumeCsiVolumeIdMutationKey() {
  return ['volume', '/volume/csi/{volumeId}', 'POST'] as const
}

export function getPostVolumeCsiVolumeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.volume.csi>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.volume.csi>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.volume.csi>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.volume.csi>['post']>[0]
      options?: Parameters<ReturnType<typeof client.volume.csi>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVolumeCsiVolumeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volume.csi(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVolumeCsiVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.volume.csi>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.volume.csi>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.volume.csi>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.volume.csi>['post']>[0]
          options?: Parameters<ReturnType<typeof client.volume.csi>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVolumeCsiVolumeIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVolumeCsiVolumeIdMutationKey() {
  return ['volume', '/volume/csi/{volumeId}', 'DELETE'] as const
}

export function getDeleteVolumeCsiVolumeIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.volume.csi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.volume.csi>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.volume.csi>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.volume.csi>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.volume.csi>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVolumeCsiVolumeIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volume.csi(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVolumeCsiVolumeId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.volume.csi>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.volume.csi>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.volume.csi>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.volume.csi>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.volume.csi>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVolumeCsiVolumeIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVolumeCsiVolumeIdActionMutationKey() {
  return ['volume', '/volume/csi/{volumeId}/{action}', 'POST'] as const
}

export function getPostVolumeCsiVolumeIdActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.volume.csi>[0],
  params2: Parameters<ReturnType<typeof client.volume.csi>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVolumeCsiVolumeIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volume.csi(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVolumeCsiVolumeIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.volume.csi>[0],
  params2: Parameters<ReturnType<typeof client.volume.csi>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['post']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVolumeCsiVolumeIdActionMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVolumeCsiVolumeIdActionMutationKey() {
  return ['volume', '/volume/csi/{volumeId}/{action}', 'DELETE'] as const
}

export function getDeleteVolumeCsiVolumeIdActionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.volume.csi>[0],
  params2: Parameters<ReturnType<typeof client.volume.csi>>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVolumeCsiVolumeIdActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volume.csi(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVolumeCsiVolumeIdAction<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.volume.csi>[0],
  params2: Parameters<ReturnType<typeof client.volume.csi>>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client.volume.csi>>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVolumeCsiVolumeIdActionMutationOptions<TError, TOnMutateResult>(
    params,
    params2,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVolumesQueryKey(options?: Parameters<typeof client.volumes.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes', keyArgs] as const
}

export function getVolumesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(options?: Parameters<typeof client.volumes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesQueryKey>
  >({
    queryKey: getVolumesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volumes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVolumesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVolumes<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVolumesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVolumesMutationKey() {
  return ['volumes', '/volumes', 'POST'] as const
}

export function getPostVolumesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.volumes.post>[0]
      options?: Parameters<typeof client.volumes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVolumesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVolumes<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.volumes.post>[0]
          options?: Parameters<typeof client.volumes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVolumesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getVolumesExternalQueryKey(
  options?: Parameters<typeof client.volumes.external.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes/external', keyArgs] as const
}

export function getVolumesExternalQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.external.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.external.get>>['error'], null>,
>(options?: Parameters<typeof client.volumes.external.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.external.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesExternalQueryKey>
  >({
    queryKey: getVolumesExternalQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volumes.external.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVolumesExternal<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.external.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.external.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.external.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesExternalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.external.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVolumesExternalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVolumesExternal<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.external.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.external.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.external.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesExternalQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.external.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVolumesExternalQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getVolumesSnapshotQueryKey(
  options?: Parameters<typeof client.volumes.snapshot.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['volumes', '/volumes/snapshot', keyArgs] as const
}

export function getVolumesSnapshotQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.snapshot.get>>['error'], null>,
>(options?: Parameters<typeof client.volumes.snapshot.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.snapshot.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getVolumesSnapshotQueryKey>
  >({
    queryKey: getVolumesSnapshotQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.volumes.snapshot.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useVolumesSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getVolumesSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseVolumesSnapshot<
  TData = Extract<Awaited<ReturnType<typeof client.volumes.snapshot.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.snapshot.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.snapshot.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getVolumesSnapshotQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.volumes.snapshot.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getVolumesSnapshotQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostVolumesSnapshotMutationKey() {
  return ['volumes', '/volumes/snapshot', 'POST'] as const
}

export function getPostVolumesSnapshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.snapshot.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.volumes.snapshot.post>[0]
      options?: Parameters<typeof client.volumes.snapshot.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVolumesSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes.snapshot.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVolumesSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.snapshot.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.volumes.snapshot.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.volumes.snapshot.post>[0]
          options?: Parameters<typeof client.volumes.snapshot.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostVolumesSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteVolumesSnapshotMutationKey() {
  return ['volumes', '/volumes/snapshot', 'DELETE'] as const
}

export function getDeleteVolumesSnapshotMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.snapshot.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.volumes.snapshot.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.volumes.snapshot.delete>[0]
      options?: Parameters<typeof client.volumes.snapshot.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteVolumesSnapshotMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.volumes.snapshot.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteVolumesSnapshot<
  TError = Exclude<Awaited<ReturnType<typeof client.volumes.snapshot.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.volumes.snapshot.delete>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<typeof client.volumes.snapshot.delete>[0]
          options?: Parameters<typeof client.volumes.snapshot.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteVolumesSnapshotMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
