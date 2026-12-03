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

export function getV1alpha1Key() {
  return ['v1alpha1'] as const
}

export function getV1alpha1TablesQueryKey(
  options?: Parameters<typeof client.v1alpha1.tables.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/tables', keyArgs] as const
}

export function getV1alpha1TablesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>['error'], null>,
>(options?: Parameters<typeof client.v1alpha1.tables.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1TablesQueryKey>
  >({
    queryKey: getV1alpha1TablesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1alpha1.tables.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1Tables<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1TablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha1.tables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1TablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1Tables<
  TData = Extract<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1alpha1.tables.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1TablesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha1.tables.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1TablesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1alpha1WorkspacesQueryKey(
  options?: Parameters<typeof client.v1alpha1.workspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/workspaces', keyArgs] as const
}

export function getV1alpha1WorkspacesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>['error'], null>,
>(options?: Parameters<typeof client.v1alpha1.workspaces.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1WorkspacesQueryKey>
  >({
    queryKey: getV1alpha1WorkspacesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1alpha1.workspaces.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1Workspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1WorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha1.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1WorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1Workspaces<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1alpha1.workspaces.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1WorkspacesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1alpha1.workspaces.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1WorkspacesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV1alpha1NameQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{name}', params, keyArgs] as const
}

export function getV1alpha1NameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1NameQueryKey>
  >({
    queryKey: getV1alpha1NameQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1NameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1NameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'DELETE'] as const
}

export function getDeleteV1alpha1NameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1alpha1Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV1alpha1NameMutationKey() {
  return ['v1alpha1', '/v1alpha1/{name}', 'PATCH'] as const
}

export function getPatchV1alpha1NameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1alpha1NameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1alpha1Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchV1alpha1NameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1alpha1ParentRowsQueryKey(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['rows']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1alpha1', '/v1alpha1/{parent}/rows', params, keyArgs] as const
}

export function getV1alpha1ParentRowsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: Parameters<ReturnType<typeof client.v1alpha1>['rows']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1alpha1ParentRowsQueryKey>
  >({
    queryKey: getV1alpha1ParentRowsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .v1alpha1(params)
        .rows.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1alpha1ParentRows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentRowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['rows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV1alpha1ParentRowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1alpha1ParentRows<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1alpha1ParentRowsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1alpha1>['rows']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV1alpha1ParentRowsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostV1alpha1ParentRowsMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/rows', 'POST'] as const
}

export function getPostV1alpha1ParentRowsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['rows']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['rows']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentRowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params).rows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentRows<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['rows']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['rows']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentRowsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV1alpha1ParentRowsBatchCreateMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/rows:batchCreate', 'POST'] as const
}

export function getPostV1alpha1ParentRowsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentRowsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params)['rows:batchCreate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentRowsBatchCreate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchCreate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentRowsBatchCreateMutationOptions<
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

export function getPostV1alpha1ParentRowsBatchDeleteMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/rows:batchDelete', 'POST'] as const
}

export function getPostV1alpha1ParentRowsBatchDeleteMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentRowsBatchDeleteMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params)['rows:batchDelete'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentRowsBatchDelete<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchDelete']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentRowsBatchDeleteMutationOptions<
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

export function getPostV1alpha1ParentRowsBatchUpdateMutationKey() {
  return ['v1alpha1', '/v1alpha1/{parent}/rows:batchUpdate', 'POST'] as const
}

export function getPostV1alpha1ParentRowsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1alpha1>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1alpha1ParentRowsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1alpha1(params)['rows:batchUpdate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1alpha1ParentRowsBatchUpdate<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.v1alpha1>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>[0]
          options?: Parameters<ReturnType<typeof client.v1alpha1>['rows:batchUpdate']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1alpha1ParentRowsBatchUpdateMutationOptions<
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
