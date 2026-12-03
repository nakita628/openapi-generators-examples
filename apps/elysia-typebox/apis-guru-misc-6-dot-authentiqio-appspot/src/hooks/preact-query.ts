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

export function getKeyKey() {
  return ['key'] as const
}

export function getLoginKey() {
  return ['login'] as const
}

export function getScopeKey() {
  return ['scope'] as const
}

export function getPostKeyMutationKey() {
  return ['key', '/key', 'POST'] as const
}

export function getPostKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.key.post>[0]
      options?: Parameters<typeof client.key.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.key.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.key.post>[0]
          options?: Parameters<typeof client.key.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKeyMutationKey() {
  return ['key', '/key', 'DELETE'] as const
}

export function getDeleteKeyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.key.delete>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.key.delete>[0]
      options: Parameters<typeof client.key.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKey<
  TError = Exclude<Awaited<ReturnType<typeof client.key.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.key.delete>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<typeof client.key.delete>[0]
          options: Parameters<typeof client.key.delete>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getKeyPKQueryKey(params: Parameters<typeof client.key>[0]) {
  return ['key', '/key/{PK}', params] as const
}

export function getKeyPKQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: Parameters<ReturnType<typeof client.key>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getKeyPKQueryKey>
  >({
    queryKey: getKeyPKQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .key(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useKeyPK<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeyPKQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.key>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getKeyPKQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseKeyPK<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.key>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getKeyPKQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.key>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getKeyPKQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutKeyPKMutationKey() {
  return ['key', '/key/{PK}', 'PUT'] as const
}

export function getPutKeyPKMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.key>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.key>['put']>[0]
      options?: Parameters<ReturnType<typeof client.key>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutKeyPKMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client.key>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.key>['put']>[0]
          options?: Parameters<ReturnType<typeof client.key>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutKeyPKMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostKeyPKMutationKey() {
  return ['key', '/key/{PK}', 'POST'] as const
}

export function getPostKeyPKMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.key>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.key>['post']>[0]
      options?: Parameters<ReturnType<typeof client.key>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostKeyPKMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.key>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.key>['post']>[0]
          options?: Parameters<ReturnType<typeof client.key>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostKeyPKMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteKeyPKMutationKey() {
  return ['key', '/key/{PK}', 'DELETE'] as const
}

export function getDeleteKeyPKMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.key>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
      options: Parameters<ReturnType<typeof client.key>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteKeyPKMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.key(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteKeyPK<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.key>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.key>['delete']>[0]
          options: Parameters<ReturnType<typeof client.key>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteKeyPKMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadKeyPKQueryKey(params: Parameters<typeof client.key>[0]) {
  return ['key', '/key/{PK}', params] as const
}

export function getHeadKeyPKQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: Parameters<ReturnType<typeof client.key>['head']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadKeyPKQueryKey>
  >({
    queryKey: getHeadKeyPKQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .key(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadKeyPK<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadKeyPKQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.key>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadKeyPKQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadKeyPK<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.key>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.key>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.key>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadKeyPKQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.key>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadKeyPKQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostLoginMutationKey() {
  return ['login', '/login', 'POST'] as const
}

export function getPostLoginMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.login.post>[0]
      options: Parameters<typeof client.login.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLoginMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.login.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostLogin<
  TError = Exclude<Awaited<ReturnType<typeof client.login.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.login.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.login.post>[0]
          options: Parameters<typeof client.login.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostLoginMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScopeMutationKey() {
  return ['scope', '/scope', 'POST'] as const
}

export function getPostScopeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.scope.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.scope.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.scope.post>[0]
      options?: Parameters<typeof client.scope.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScopeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScope<
  TError = Exclude<Awaited<ReturnType<typeof client.scope.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.scope.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.scope.post>[0]
          options?: Parameters<typeof client.scope.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScopeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getScopeJobQueryKey(params: Parameters<typeof client.scope>[0]) {
  return ['scope', '/scope/{job}', params] as const
}

export function getScopeJobQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: Parameters<ReturnType<typeof client.scope>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getScopeJobQueryKey>
  >({
    queryKey: getScopeJobQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scope(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useScopeJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScopeJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scope>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getScopeJobQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseScopeJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scope>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getScopeJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scope>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getScopeJobQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutScopeJobMutationKey() {
  return ['scope', '/scope/{job}', 'PUT'] as const
}

export function getPutScopeJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scope>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scope>['put']>[0]
      options?: Parameters<ReturnType<typeof client.scope>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutScopeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scope>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scope>['put']>[0]
          options?: Parameters<ReturnType<typeof client.scope>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutScopeJobMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostScopeJobMutationKey() {
  return ['scope', '/scope/{job}', 'POST'] as const
}

export function getPostScopeJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scope>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scope>['post']>[0]
      options?: Parameters<ReturnType<typeof client.scope>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostScopeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scope>['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scope>['post']>[0]
          options?: Parameters<ReturnType<typeof client.scope>['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostScopeJobMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteScopeJobMutationKey() {
  return ['scope', '/scope/{job}', 'DELETE'] as const
}

export function getDeleteScopeJobMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.scope>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.scope>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.scope>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteScopeJobMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.scope(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteScopeJob<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scope>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.scope>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.scope>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteScopeJobMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadScopeJobQueryKey(params: Parameters<typeof client.scope>[0]) {
  return ['scope', '/scope/{job}', params] as const
}

export function getHeadScopeJobQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: Parameters<ReturnType<typeof client.scope>['head']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHeadScopeJobQueryKey>
  >({
    queryKey: getHeadScopeJobQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .scope(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useHeadScopeJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadScopeJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scope>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHeadScopeJobQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHeadScopeJob<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>['error'], null>,
>(
  params: Parameters<typeof client.scope>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.scope>['head']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getHeadScopeJobQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.scope>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHeadScopeJobQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
