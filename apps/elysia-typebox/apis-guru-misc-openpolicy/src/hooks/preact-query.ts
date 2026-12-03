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

export function getHealthKey() {
  return ['health'] as const
}

export function getV0Key() {
  return ['v0'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostIndexMutationKey() {
  return ['', '/', 'POST'] as const
}

export function getPostIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
    TOnMutateResult
  >({
    mutationKey: getPostIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
        TError,
        { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHealthQueryKey(options?: Parameters<typeof client.health.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['health', '/health', keyArgs] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV0DataPathMutationKey() {
  return ['v0', '/v0/data/{path}', 'POST'] as const
}

export function getPostV0DataPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.data>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v0.data>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v0.data>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v0.data>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v0.data>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV0DataPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v0.data(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV0DataPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v0.data>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v0.data>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v0.data>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v0.data>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v0.data>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV0DataPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1CompileMutationKey() {
  return ['v1', '/v1/compile', 'POST'] as const
}

export function getPostV1CompileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.compile.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.compile.post>[0]
      options?: Parameters<typeof client.v1.compile.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1CompileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.compile.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Compile<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.compile.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.compile.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.compile.post>[0]
          options?: Parameters<typeof client.v1.compile.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1CompileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ConfigQueryKey(options?: Parameters<typeof client.v1.config.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/config', keyArgs] as const
}

export function getV1ConfigQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.config.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ConfigQueryKey>
  >({
    queryKey: getV1ConfigQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.config.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Config<
  TData = Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Config<
  TData = Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.config.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.config.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1ConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.config.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1ConfigQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1DataPathQueryKey(
  params: Parameters<typeof client.v1.data>[0],
  options?: Parameters<ReturnType<typeof client.v1.data>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/data/{path}', params, keyArgs] as const
}

export function getV1DataPathQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.data>[0],
  options?: Parameters<ReturnType<typeof client.v1.data>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DataPathQueryKey>
  >({
    queryKey: getV1DataPathQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .data(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1DataPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.data>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DataPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1DataPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1DataPath<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.data>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.data>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1DataPathQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.data>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1DataPathQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1DataPathMutationKey() {
  return ['v1', '/v1/data/{path}', 'PUT'] as const
}

export function getPutV1DataPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.data>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1.data>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.data>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.data>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1DataPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.data(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1DataPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.data>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.data>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.data>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.data>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1DataPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1DataPathMutationKey() {
  return ['v1', '/v1/data/{path}', 'POST'] as const
}

export function getPostV1DataPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.data>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.data>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.data>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.data>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DataPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.data(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DataPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.data>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.data>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.data>['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1.data>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1DataPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1DataPathMutationKey() {
  return ['v1', '/v1/data/{path}', 'DELETE'] as const
}

export function getDeleteV1DataPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.data>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.data>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.data>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.data>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1DataPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.data(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1DataPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.data>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.data>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.data>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.data>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1DataPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1DataPathMutationKey() {
  return ['v1', '/v1/data/{path}', 'PATCH'] as const
}

export function getPatchV1DataPathMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.data>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.data>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.data>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.data>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DataPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.data(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DataPath<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.data>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.data>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.data>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.data>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1.data>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1DataPathMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PoliciesQueryKey(options?: Parameters<typeof client.v1.policies.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/policies', keyArgs] as const
}

export function getV1PoliciesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policies.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.policies.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.policies.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PoliciesQueryKey>
  >({
    queryKey: getV1PoliciesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.policies.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Policies<
  TData = Extract<Awaited<ReturnType<typeof client.v1.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Policies<
  TData = Extract<Awaited<ReturnType<typeof client.v1.policies.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.policies.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.policies.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1PoliciesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.policies.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PoliciesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1PoliciesIdQueryKey(
  params: Parameters<typeof client.v1.policies>[0],
  options?: Parameters<ReturnType<typeof client.v1.policies>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/policies/{id}', params, keyArgs] as const
}

export function getV1PoliciesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.policies>[0],
  options?: Parameters<ReturnType<typeof client.v1.policies>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PoliciesIdQueryKey>
  >({
    queryKey: getV1PoliciesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .policies(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.policies>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1PoliciesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PoliciesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.policies>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.policies>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PoliciesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.policies>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1PoliciesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutV1PoliciesIdMutationKey() {
  return ['v1', '/v1/policies/{id}', 'PUT'] as const
}

export function getPutV1PoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.policies>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.policies>['put']>[0]
      options?: Parameters<ReturnType<typeof client.v1.policies>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.policies(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV1PoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.policies>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1.policies>['put']>[0]
          options?: Parameters<ReturnType<typeof client.v1.policies>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PoliciesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1PoliciesIdMutationKey() {
  return ['v1', '/v1/policies/{id}', 'DELETE'] as const
}

export function getDeleteV1PoliciesIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.policies>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.policies>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.policies>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.policies>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1PoliciesIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.policies(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1PoliciesId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.policies>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1.policies>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.policies>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1.policies>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1.policies>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1PoliciesIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1QueryQueryKey(options: Parameters<typeof client.v1.query.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/query', keyArgs] as const
}

export function getV1QueryQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.get>>['error'], null>,
>(options: Parameters<typeof client.v1.query.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.query.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1QueryQueryKey>
  >({
    queryKey: getV1QueryQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.query.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Query<
  TData = Extract<Awaited<ReturnType<typeof client.v1.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1QueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1QueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Query<
  TData = Extract<Awaited<ReturnType<typeof client.v1.query.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.query.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1QueryQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.query.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1QueryQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1QueryMutationKey() {
  return ['v1', '/v1/query', 'POST'] as const
}

export function getPostV1QueryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.query.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.query.post>[0]
      options?: Parameters<typeof client.v1.query.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1QueryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.query.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Query<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.query.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v1.query.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v1.query.post>[0]
          options?: Parameters<typeof client.v1.query.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1QueryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
