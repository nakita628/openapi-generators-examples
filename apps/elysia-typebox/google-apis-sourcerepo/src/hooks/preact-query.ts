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

export function getV1Key() {
  return ['v1'] as const
}

export function getV1NameQueryKey(params: Parameters<typeof client.v1>[0]) {
  return ['v1', '/v1/{name}', params] as const
}

export function getV1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameQueryKey>
  >({
    queryKey: getV1NameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'DELETE'] as const
}

export function getDeleteV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1NameMutationKey() {
  return ['v1', '/v1/{name}', 'PATCH'] as const
}

export function getPatchV1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NameConfigQueryKey(params: Parameters<typeof client.v1>[0]) {
  return ['v1', '/v1/{name}/config', params] as const
}

export function getV1NameConfigQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['config']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameConfigQueryKey>
  >({
    queryKey: getV1NameConfigQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1NameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NameConfigQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1NameConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['config']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameConfigQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NameConfigQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPatchV1NameConfigMutationKey() {
  return ['v1', '/v1/{name}/config', 'PATCH'] as const
}

export function getPatchV1NameConfigMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['config']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['config']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['config']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1NameConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).config.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1NameConfig<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['config']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['config']['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['config']['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['config']['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1NameConfigMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1NameReposQueryKey(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['repos']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{name}/repos', params, keyArgs] as const
}

export function getV1NameReposQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: Parameters<ReturnType<typeof client.v1>['repos']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1NameReposQueryKey>
  >({
    queryKey: getV1NameReposQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1(params)
        .repos.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1NameRepos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameReposQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['repos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1NameReposQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1NameRepos<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1NameReposQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['repos']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1NameReposQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1ParentReposMutationKey() {
  return ['v1', '/v1/{parent}/repos', 'POST'] as const
}

export function getPostV1ParentReposMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1>['repos']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1>['repos']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1ParentReposMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1(params).repos.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1ParentRepos<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1>['repos']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1>['repos']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1>['repos']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1ParentReposMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
