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

export function getPoliciesKey() {
  return ['policies'] as const
}

export function getTagsKey() {
  return ['tags'] as const
}

export function getPoliciesQueryKey(options?: Parameters<typeof client.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['policies', '/policies', keyArgs] as const
}

export function getPoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesQueryKey>
  >({
    queryKey: getPoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePolicies<
  TData = Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostPoliciesMutationKey() {
  return ['policies', '/policies', 'POST'] as const
}

export function getPostPoliciesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.policies.post>[0]
      options?: Parameters<typeof client.policies.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPolicies<
  TError = Exclude<Awaited<ReturnType<typeof client.policies.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.policies.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.policies.post>[0]
          options?: Parameters<typeof client.policies.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPoliciesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPoliciesPolicyIdIndexQueryKey(params: Parameters<typeof client.policies>[0]) {
  return ['policies', '/policies/{policyId}/', params] as const
}

export function getPoliciesPolicyIdIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: Parameters<ReturnType<typeof client.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPoliciesPolicyIdIndexQueryKey>
  >({
    queryKey: getPoliciesPolicyIdIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function usePoliciesPolicyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPoliciesPolicyIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePoliciesPolicyIdIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPoliciesPolicyIdIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPoliciesPolicyIdIndexQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeletePoliciesPolicyIdIndexMutationKey() {
  return ['policies', '/policies/{policyId}/', 'DELETE'] as const
}

export function getDeletePoliciesPolicyIdIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePoliciesPolicyIdIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePoliciesPolicyIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.policies>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.policies>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePoliciesPolicyIdIndexMutationOptions<TError, TOnMutateResult>(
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

export function getTagsResourceArnQueryKey(params: Parameters<typeof client.tags>[0]) {
  return ['tags', '/tags/{resourceArn}', params] as const
}

export function getTagsResourceArnQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: Parameters<ReturnType<typeof client.tags>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTagsResourceArnQueryKey>
  >({
    queryKey: getTagsResourceArnQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .tags(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTagsResourceArn<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTagsResourceArnQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.tags>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getTagsResourceArnQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostTagsResourceArnMutationKey() {
  return ['tags', '/tags/{resourceArn}', 'POST'] as const
}

export function getPostTagsResourceArnMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.tags>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.tags>['post']>[0]
      options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTagsResourceArnMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tags(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostTagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.tags>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.tags>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.tags>['post']>[0]
          options?: Parameters<ReturnType<typeof client.tags>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostTagsResourceArnMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchPoliciesPolicyIdMutationKey() {
  return ['policies', '/policies/{policyId}', 'PATCH'] as const
}

export function getPatchPoliciesPolicyIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.policies>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.policies>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPoliciesPolicyIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.policies(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPoliciesPolicyId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.policies>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.policies>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.policies>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchPoliciesPolicyIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
