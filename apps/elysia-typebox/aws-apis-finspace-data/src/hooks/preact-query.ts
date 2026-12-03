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

export function getCredentialsKey() {
  return ['credentials'] as const
}

export function getDatasetsKey() {
  return ['datasets'] as const
}

export function getDatasetsv2Key() {
  return ['datasetsv2'] as const
}

export function getPermissionGroupKey() {
  return ['permission-group'] as const
}

export function getPermissionGroupMaxResultsKey() {
  return ['permission-group#maxResults'] as const
}

export function getUserKey() {
  return ['user'] as const
}

export function getUserMaxResultsKey() {
  return ['user#maxResults'] as const
}

export function getWorkingLocationV1Key() {
  return ['workingLocationV1'] as const
}

export function getPostPermissionGroupPermissionGroupIdUsersUserIdMutationKey() {
  return [
    'permission-group',
    '/permission-group/{permissionGroupId}/users/{userId}',
    'POST',
  ] as const
}

export function getPostPermissionGroupPermissionGroupIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['permission-group']>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPermissionGroupPermissionGroupIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['permission-group'](params)
        .users(params2)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPermissionGroupPermissionGroupIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['permission-group']>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['post']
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
  const mutationDefaults = getPostPermissionGroupPermissionGroupIdUsersUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeletePermissionGroupPermissionGroupIdUsersUserIdMutationKey() {
  return [
    'permission-group',
    '/permission-group/{permissionGroupId}/users/{userId}',
    'DELETE',
  ] as const
}

export function getDeletePermissionGroupPermissionGroupIdUsersUserIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['permission-group']>['users']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePermissionGroupPermissionGroupIdUsersUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['permission-group'](params)
        .users(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePermissionGroupPermissionGroupIdUsersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  params2: Parameters<ReturnType<(typeof client)['permission-group']>['users']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<ReturnType<(typeof client)['permission-group']>['users']>['delete']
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
  const mutationDefaults = getDeletePermissionGroupPermissionGroupIdUsersUserIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetsDatasetIdChangesetsv2QueryKey(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets/{datasetId}/changesetsv2', params, keyArgs] as const
}

export function getDatasetsDatasetIdChangesetsv2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetIdChangesetsv2QueryKey>
  >({
    queryKey: getDatasetsDatasetIdChangesetsv2QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .changesetsv2.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsDatasetIdChangesetsv2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdChangesetsv2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetsDatasetIdChangesetsv2QueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetsDatasetIdChangesetsv2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdChangesetsv2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetsDatasetIdChangesetsv2QueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDatasetsDatasetIdChangesetsv2MutationKey() {
  return ['datasets', '/datasets/{datasetId}/changesetsv2', 'POST'] as const
}

export function getPostDatasetsDatasetIdChangesetsv2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[0]
      options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetsDatasetIdChangesetsv2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).changesetsv2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetsDatasetIdChangesetsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[0]
          options?: Parameters<ReturnType<typeof client.datasets>['changesetsv2']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasetsDatasetIdChangesetsv2MutationOptions<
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

export function getDatasetsDatasetIdDataviewsv2QueryKey(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasets', '/datasets/{datasetId}/dataviewsv2', params, keyArgs] as const
}

export function getDatasetsDatasetIdDataviewsv2QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetIdDataviewsv2QueryKey>
  >({
    queryKey: getDatasetsDatasetIdDataviewsv2QueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .dataviewsv2.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsDatasetIdDataviewsv2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdDataviewsv2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetsDatasetIdDataviewsv2QueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetsDatasetIdDataviewsv2<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdDataviewsv2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetsDatasetIdDataviewsv2QueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDatasetsDatasetIdDataviewsv2MutationKey() {
  return ['datasets', '/datasets/{datasetId}/dataviewsv2', 'POST'] as const
}

export function getPostDatasetsDatasetIdDataviewsv2MutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[0]
      options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetsDatasetIdDataviewsv2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).dataviewsv2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetsDatasetIdDataviewsv2<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[0]
          options?: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasetsDatasetIdDataviewsv2MutationOptions<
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

export function getDatasetsv2QueryKey(options?: Parameters<typeof client.datasetsv2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['datasetsv2', '/datasetsv2', keyArgs] as const
}

export function getDatasetsv2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.get>>['error'], null>,
>(options?: Parameters<typeof client.datasetsv2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsv2QueryKey>
  >({
    queryKey: getDatasetsv2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.datasetsv2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsv2<
  TData = Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsv2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasetsv2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getDatasetsv2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseDatasetsv2<
  TData = Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.datasetsv2.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsv2QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.datasetsv2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getDatasetsv2QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostDatasetsv2MutationKey() {
  return ['datasetsv2', '/datasetsv2', 'POST'] as const
}

export function getPostDatasetsv2MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.datasetsv2.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.datasetsv2.post>[0]
      options?: Parameters<typeof client.datasetsv2.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetsv2MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasetsv2.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetsv2<
  TError = Exclude<Awaited<ReturnType<typeof client.datasetsv2.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.datasetsv2.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.datasetsv2.post>[0]
          options?: Parameters<typeof client.datasetsv2.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDatasetsv2MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPermissionGroupMutationKey() {
  return ['permission-group', '/permission-group', 'POST'] as const
}

export function getPostPermissionGroupMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['permission-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['permission-group']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['permission-group']['post']>[0]
      options?: Parameters<(typeof client)['permission-group']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPermissionGroupMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['permission-group'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPermissionGroup<
  TError = Exclude<Awaited<ReturnType<(typeof client)['permission-group']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['permission-group']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['permission-group']['post']>[0]
          options?: Parameters<(typeof client)['permission-group']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostPermissionGroupMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserMutationKey() {
  return ['user', '/user', 'POST'] as const
}

export function getPostUserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.user.post>[0]
      options?: Parameters<typeof client.user.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUser<
  TError = Exclude<Awaited<ReturnType<typeof client.user.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.user.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.user.post>[0]
          options?: Parameters<typeof client.user.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetsv2DatasetIdQueryKey(params: Parameters<typeof client.datasetsv2>[0]) {
  return ['datasetsv2', '/datasetsv2/{datasetId}', params] as const
}

export function getDatasetsv2DatasetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: Parameters<ReturnType<typeof client.datasetsv2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsv2DatasetIdQueryKey>
  >({
    queryKey: getDatasetsv2DatasetIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasetsv2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsv2DatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsv2DatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasetsv2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetsv2DatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetsv2DatasetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsv2DatasetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.datasetsv2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetsv2DatasetIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDatasetsv2DatasetIdMutationKey() {
  return ['datasetsv2', '/datasetsv2/{datasetId}', 'PUT'] as const
}

export function getPutDatasetsv2DatasetIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasetsv2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.datasetsv2>['put']>[0]
      options?: Parameters<ReturnType<typeof client.datasetsv2>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasetsv2DatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasetsv2(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasetsv2DatasetId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.datasetsv2>['put']>[0]
          options?: Parameters<ReturnType<typeof client.datasetsv2>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutDatasetsv2DatasetIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteDatasetsv2DatasetIdMutationKey() {
  return ['datasetsv2', '/datasetsv2/{datasetId}', 'DELETE'] as const
}

export function getDeleteDatasetsv2DatasetIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.datasetsv2>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteDatasetsv2DatasetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasetsv2(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteDatasetsv2DatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasetsv2>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.datasetsv2>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.datasetsv2>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteDatasetsv2DatasetIdMutationOptions<TError, TOnMutateResult>(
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

export function getPermissionGroupPermissionGroupIdQueryKey(
  params: Parameters<(typeof client)['permission-group']>[0],
) {
  return ['permission-group', '/permission-group/{permissionGroupId}', params] as const
}

export function getPermissionGroupPermissionGroupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: Parameters<ReturnType<(typeof client)['permission-group']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionGroupPermissionGroupIdQueryKey>
  >({
    queryKey: getPermissionGroupPermissionGroupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['permission-group'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissionGroupPermissionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionGroupPermissionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['permission-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getPermissionGroupPermissionGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePermissionGroupPermissionGroupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionGroupPermissionGroupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['permission-group']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getPermissionGroupPermissionGroupIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutPermissionGroupPermissionGroupIdMutationKey() {
  return ['permission-group', '/permission-group/{permissionGroupId}', 'PUT'] as const
}

export function getPutPermissionGroupPermissionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['permission-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutPermissionGroupPermissionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['permission-group'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutPermissionGroupPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[0]
          options?: Parameters<ReturnType<(typeof client)['permission-group']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutPermissionGroupPermissionGroupIdMutationOptions<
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

export function getDeletePermissionGroupPermissionGroupIdMutationKey() {
  return ['permission-group', '/permission-group/{permissionGroupId}', 'DELETE'] as const
}

export function getDeletePermissionGroupPermissionGroupIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['permission-group']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePermissionGroupPermissionGroupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['permission-group'](params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeletePermissionGroupPermissionGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[0]
          options?: Parameters<ReturnType<(typeof client)['permission-group']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeletePermissionGroupPermissionGroupIdMutationOptions<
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

export function getPostUserUserIdDisableMutationKey() {
  return ['user', '/user/{userId}/disable', 'POST'] as const
}

export function getPostUserUserIdDisableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['disable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['disable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user>['disable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUserIdDisableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).disable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUserIdDisable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['disable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['disable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['disable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user>['disable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUserIdDisableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostUserUserIdEnableMutationKey() {
  return ['user', '/user/{userId}/enable', 'POST'] as const
}

export function getPostUserUserIdEnableMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['enable']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['enable']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user>['enable']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUserIdEnableMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).enable.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUserIdEnable<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['enable']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['enable']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['enable']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user>['enable']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUserIdEnableMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetsDatasetIdChangesetsv2ChangesetIdQueryKey(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
) {
  return ['datasets', '/datasets/{datasetId}/changesetsv2/{changesetId}', params, params2] as const
}

export function getDatasetsDatasetIdChangesetsv2ChangesetIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetIdChangesetsv2ChangesetIdQueryKey>
  >({
    queryKey: getDatasetsDatasetIdChangesetsv2ChangesetIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .changesetsv2(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsDatasetIdChangesetsv2ChangesetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdChangesetsv2ChangesetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetsDatasetIdChangesetsv2ChangesetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetsDatasetIdChangesetsv2ChangesetId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdChangesetsv2ChangesetIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetsDatasetIdChangesetsv2ChangesetIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutDatasetsDatasetIdChangesetsv2ChangesetIdMutationKey() {
  return ['datasets', '/datasets/{datasetId}/changesetsv2/{changesetId}', 'PUT'] as const
}

export function getPutDatasetsDatasetIdChangesetsv2ChangesetIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutDatasetsDatasetIdChangesetsv2ChangesetIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.datasets(params).changesetsv2(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutDatasetsDatasetIdChangesetsv2ChangesetId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['changesetsv2']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']>[0]
          options?: Parameters<
            ReturnType<ReturnType<typeof client.datasets>['changesetsv2']>['put']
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
  const mutationDefaults = getPutDatasetsDatasetIdChangesetsv2ChangesetIdMutationOptions<
    TError,
    TOnMutateResult
  >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDatasetsDatasetIdDataviewsv2DataviewIdQueryKey(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
) {
  return ['datasets', '/datasets/{datasetId}/dataviewsv2/{dataviewId}', params, params2] as const
}

export function getDatasetsDatasetIdDataviewsv2DataviewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDatasetsDatasetIdDataviewsv2DataviewIdQueryKey>
  >({
    queryKey: getDatasetsDatasetIdDataviewsv2DataviewIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .datasets(params)
        .dataviewsv2(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDatasetsDatasetIdDataviewsv2DataviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdDataviewsv2DataviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getDatasetsDatasetIdDataviewsv2DataviewIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDatasetsDatasetIdDataviewsv2DataviewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDatasetsDatasetIdDataviewsv2DataviewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.datasets>['dataviewsv2']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getDatasetsDatasetIdDataviewsv2DataviewIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsMutationKey() {
  return [
    'datasets',
    '/datasets/{datasetId}/dataviewsv2/{dataviewId}/external-access-details',
    'POST',
  ] as const
}

export function getPostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.datasets>['dataviewsv2']
        >['external-access-details']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<typeof client.datasets>['dataviewsv2']
          >['external-access-details']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<typeof client.datasets>['dataviewsv2']
        >['external-access-details']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<typeof client.datasets>['dataviewsv2']
        >['external-access-details']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .datasets(params)
        .dataviewsv2(params2)
        ['external-access-details'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetails<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.datasets>['dataviewsv2']
        >['external-access-details']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.datasets>[0],
  params2: Parameters<ReturnType<typeof client.datasets>['dataviewsv2']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<typeof client.datasets>['dataviewsv2']
              >['external-access-details']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<typeof client.datasets>['dataviewsv2']
            >['external-access-details']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<typeof client.datasets>['dataviewsv2']
            >['external-access-details']['post']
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
  const mutationDefaults =
    getPostDatasetsDatasetIdDataviewsv2DataviewIdExternalAccessDetailsMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCredentialsProgrammaticEnvironmentIdQueryKey(
  options: Parameters<(typeof client.credentials)['programmatic#environmentId']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['credentials', '/credentials/programmatic#environmentId', keyArgs] as const
}

export function getCredentialsProgrammaticEnvironmentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.credentials)['programmatic#environmentId']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCredentialsProgrammaticEnvironmentIdQueryKey>
  >({
    queryKey: getCredentialsProgrammaticEnvironmentIdQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.credentials['programmatic#environmentId'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCredentialsProgrammaticEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCredentialsProgrammaticEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.credentials)['programmatic#environmentId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getCredentialsProgrammaticEnvironmentIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCredentialsProgrammaticEnvironmentId<
  TData = Extract<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.credentials)['programmatic#environmentId']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCredentialsProgrammaticEnvironmentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.credentials)['programmatic#environmentId']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getCredentialsProgrammaticEnvironmentIdQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserUserIdQueryKey(params: Parameters<typeof client.user>[0]) {
  return ['user', '/user/{userId}', params] as const
}

export function getUserUserIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: Parameters<ReturnType<typeof client.user>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdQueryKey>
  >({
    queryKey: getUserUserIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.user>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getUserUserIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutUserUserIdMutationKey() {
  return ['user', '/user/{userId}', 'PUT'] as const
}

export function getPutUserUserIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['put']>[0]
      options?: Parameters<ReturnType<typeof client.user>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutUserUserIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutUserUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.user>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['put']>[0]
          options?: Parameters<ReturnType<typeof client.user>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutUserUserIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostWorkingLocationV1MutationKey() {
  return ['workingLocationV1', '/workingLocationV1', 'POST'] as const
}

export function getPostWorkingLocationV1MutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.workingLocationV1.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.workingLocationV1.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.workingLocationV1.post>[0]
      options?: Parameters<typeof client.workingLocationV1.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostWorkingLocationV1MutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.workingLocationV1.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostWorkingLocationV1<
  TError = Exclude<Awaited<ReturnType<typeof client.workingLocationV1.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.workingLocationV1.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.workingLocationV1.post>[0]
          options?: Parameters<typeof client.workingLocationV1.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostWorkingLocationV1MutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPermissionGroupMaxResultsQueryKey(
  options: Parameters<(typeof client)['permission-group#maxResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['permission-group#maxResults', '/permission-group#maxResults', keyArgs] as const
}

export function getPermissionGroupMaxResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client)['permission-group#maxResults']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionGroupMaxResultsQueryKey>
  >({
    queryKey: getPermissionGroupMaxResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['permission-group#maxResults'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissionGroupMaxResults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionGroupMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['permission-group#maxResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getPermissionGroupMaxResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePermissionGroupMaxResults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['permission-group#maxResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionGroupMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['permission-group#maxResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getPermissionGroupMaxResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getUserUserIdPermissionGroupsMaxResultsQueryKey(
  params: Parameters<typeof client.user>[0],
  options: Parameters<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user', '/user/{userId}/permission-groups#maxResults', params, keyArgs] as const
}

export function getUserUserIdPermissionGroupsMaxResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: Parameters<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserUserIdPermissionGroupsMaxResultsQueryKey>
  >({
    queryKey: getUserUserIdPermissionGroupsMaxResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .user(params)
        ['permission-groups#maxResults'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useUserUserIdPermissionGroupsMaxResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPermissionGroupsMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getUserUserIdPermissionGroupsMaxResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseUserUserIdPermissionGroupsMaxResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.user>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserUserIdPermissionGroupsMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.user>['permission-groups#maxResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getUserUserIdPermissionGroupsMaxResultsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getUserMaxResultsQueryKey(
  options: Parameters<(typeof client)['user#maxResults']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['user#maxResults', '/user#maxResults', keyArgs] as const
}

export function getUserMaxResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['user#maxResults']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getUserMaxResultsQueryKey>
  >({
    queryKey: getUserMaxResultsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['user#maxResults'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useUserMaxResults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['user#maxResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getUserMaxResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseUserMaxResults<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['user#maxResults']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getUserMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['user#maxResults']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getUserMaxResultsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPermissionGroupPermissionGroupIdUsersMaxResultsQueryKey(
  params: Parameters<(typeof client)['permission-group']>[0],
  options: Parameters<
    ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'permission-group',
    '/permission-group/{permissionGroupId}/users#maxResults',
    params,
    keyArgs,
  ] as const
}

export function getPermissionGroupPermissionGroupIdUsersMaxResultsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options: Parameters<
    ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionGroupPermissionGroupIdUsersMaxResultsQueryKey>
  >({
    queryKey: getPermissionGroupPermissionGroupIdUsersMaxResultsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['permission-group'](params)['users#maxResults'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissionGroupPermissionGroupIdUsersMaxResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionGroupPermissionGroupIdUsersMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getPermissionGroupPermissionGroupIdUsersMaxResultsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspensePermissionGroupPermissionGroupIdUsersMaxResults<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['permission-group']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionGroupPermissionGroupIdUsersMaxResultsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['permission-group']>['users#maxResults']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getPermissionGroupPermissionGroupIdUsersMaxResultsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostUserUserIdPasswordMutationKey() {
  return ['user', '/user/{userId}/password', 'POST'] as const
}

export function getPostUserUserIdPasswordMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.user>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.user>['password']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.user>['password']['post']>[0]
      options?: Parameters<ReturnType<typeof client.user>['password']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostUserUserIdPasswordMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.user(params).password.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostUserUserIdPassword<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.user>['password']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.user>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.user>['password']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.user>['password']['post']>[0]
          options?: Parameters<ReturnType<typeof client.user>['password']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostUserUserIdPasswordMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
