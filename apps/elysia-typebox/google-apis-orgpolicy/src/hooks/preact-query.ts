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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2NameQueryKey(params: Parameters<typeof client.v2>[0]) {
  return ['v2', '/v2/{name}', params] as const
}

export function getV2NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2NameQueryKey>
  >({
    queryKey: getV2NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'DELETE'] as const
}

export function getDeleteV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2NameMutationKey() {
  return ['v2', '/v2/{name}', 'PATCH'] as const
}

export function getPatchV2NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV2NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ParentConstraintsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['constraints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/constraints', params, keyArgs] as const
}

export function getV2ParentConstraintsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['constraints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentConstraintsQueryKey>
  >({
    queryKey: getV2ParentConstraintsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .constraints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentConstraints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentConstraintsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['constraints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentConstraintsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentConstraints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['constraints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentConstraintsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['constraints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentConstraintsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ParentCustomConstraintsQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['customConstraints']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/customConstraints', params, keyArgs] as const
}

export function getV2ParentCustomConstraintsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['customConstraints']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentCustomConstraintsQueryKey>
  >({
    queryKey: getV2ParentCustomConstraintsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .customConstraints.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentCustomConstraints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentCustomConstraintsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['customConstraints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV2ParentCustomConstraintsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ParentCustomConstraints<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentCustomConstraintsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['customConstraints']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ParentCustomConstraintsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV2ParentCustomConstraintsMutationKey() {
  return ['v2', '/v2/{parent}/customConstraints', 'POST'] as const
}

export function getPostV2ParentCustomConstraintsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['customConstraints']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['customConstraints']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentCustomConstraintsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).customConstraints.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentCustomConstraints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['customConstraints']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['customConstraints']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['customConstraints']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentCustomConstraintsMutationOptions<TError, TOnMutateResult>(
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

export function getV2ParentPoliciesQueryKey(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['policies']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/{parent}/policies', params, keyArgs] as const
}

export function getV2ParentPoliciesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: Parameters<ReturnType<typeof client.v2>['policies']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ParentPoliciesQueryKey>
  >({
    queryKey: getV2ParentPoliciesQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v2(params)
        .policies.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ParentPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ParentPoliciesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ParentPolicies<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ParentPoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2>['policies']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ParentPoliciesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV2ParentPoliciesMutationKey() {
  return ['v2', '/v2/{parent}/policies', 'POST'] as const
}

export function getPostV2ParentPoliciesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2>['policies']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2>['policies']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ParentPoliciesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2(params).policies.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ParentPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2>['policies']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v2>['policies']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v2>['policies']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV2ParentPoliciesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
