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

export function getBackupsKey() {
  return ['backups'] as const
}

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getIndexesKey() {
  return ['indexes'] as const
}

export function getRestoreJobsKey() {
  return ['restore-jobs'] as const
}

export function getIndexesQueryKey() {
  return ['indexes', '/indexes'] as const
}

export function getIndexesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(options?: Parameters<typeof client.indexes.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesQueryKey>
  >({
    queryKey: getIndexesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.indexes.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexes<
  TData = Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.indexes.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIndexesMutationKey() {
  return ['indexes', '/indexes', 'POST'] as const
}

export function getPostIndexesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.indexes.post>[0]
      options?: Parameters<typeof client.indexes.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexes<
  TError = Exclude<Awaited<ReturnType<typeof client.indexes.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.indexes.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.indexes.post>[0]
          options?: Parameters<typeof client.indexes.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesIndexNameQueryKey(params: Parameters<typeof client.indexes>[0]) {
  return ['indexes', '/indexes/{index_name}', params] as const
}

export function getIndexesIndexNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexNameQueryKey>
  >({
    queryKey: getIndexesIndexNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexesIndexNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndexesIndexName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexesIndexNameQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteIndexesIndexNameMutationKey() {
  return ['indexes', '/indexes/{index_name}', 'DELETE'] as const
}

export function getDeleteIndexesIndexNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIndexesIndexName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.indexes>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIndexesIndexNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchIndexesIndexNameMutationKey() {
  return ['indexes', '/indexes/{index_name}', 'PATCH'] as const
}

export function getPatchIndexesIndexNameMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchIndexesIndexNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchIndexesIndexName<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['patch']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['patch']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['patch']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchIndexesIndexNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIndexesIndexNameBackupsQueryKey(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['backups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['indexes', '/indexes/{index_name}/backups', params, keyArgs] as const
}

export function getIndexesIndexNameBackupsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: Parameters<ReturnType<typeof client.indexes>['backups']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIndexesIndexNameBackupsQueryKey>
  >({
    queryKey: getIndexesIndexNameBackupsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .indexes(params)
        .backups.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndexesIndexNameBackups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexNameBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['backups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIndexesIndexNameBackupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIndexesIndexNameBackups<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIndexesIndexNameBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.indexes>['backups']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIndexesIndexNameBackupsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIndexesIndexNameBackupsMutationKey() {
  return ['indexes', '/indexes/{index_name}/backups', 'POST'] as const
}

export function getPostIndexesIndexNameBackupsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.indexes>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.indexes>['backups']['post']>[0]
      options?: Parameters<ReturnType<typeof client.indexes>['backups']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesIndexNameBackupsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes(params).backups.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesIndexNameBackups<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.indexes>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.indexes>['backups']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.indexes>['backups']['post']>[0]
          options?: Parameters<ReturnType<typeof client.indexes>['backups']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesIndexNameBackupsMutationOptions<TError, TOnMutateResult>(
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

export function getCollectionsQueryKey() {
  return ['collections', '/collections'] as const
}

export function getCollectionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsQueryKey>
  >({
    queryKey: getCollectionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCollectionsMutationKey() {
  return ['collections', '/collections', 'POST'] as const
}

export function getPostCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collections.post>[0]
      options?: Parameters<typeof client.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collections.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collections.post>[0]
          options?: Parameters<typeof client.collections.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIndexesCreateForModelMutationKey() {
  return ['indexes', '/indexes/create-for-model', 'POST'] as const
}

export function getPostIndexesCreateForModelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes)['create-for-model']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.indexes)['create-for-model']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.indexes)['create-for-model']['post']>[0]
      options?: Parameters<(typeof client.indexes)['create-for-model']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIndexesCreateForModelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.indexes['create-for-model'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIndexesCreateForModel<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.indexes)['create-for-model']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client.indexes)['create-for-model']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client.indexes)['create-for-model']['post']>[0]
          options?: Parameters<(typeof client.indexes)['create-for-model']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIndexesCreateForModelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getBackupsQueryKey(options?: Parameters<typeof client.backups.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['backups', '/backups', keyArgs] as const
}

export function getBackupsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.get>>['error'], null>,
>(options?: Parameters<typeof client.backups.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupsQueryKey>
  >({
    queryKey: getBackupsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.backups.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useBackups<
  TData = Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackups<
  TData = Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.backups.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.backups.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getBackupsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.backups.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getBackupsBackupIdQueryKey(params: Parameters<typeof client.backups>[0]) {
  return ['backups', '/backups/{backup_id}', params] as const
}

export function getBackupsBackupIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.backups>[0],
  options?: Parameters<ReturnType<typeof client.backups>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getBackupsBackupIdQueryKey>
  >({
    queryKey: getBackupsBackupIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .backups(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useBackupsBackupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.backups>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupsBackupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getBackupsBackupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseBackupsBackupId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.backups>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backups>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getBackupsBackupIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.backups>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getBackupsBackupIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteBackupsBackupIdMutationKey() {
  return ['backups', '/backups/{backup_id}', 'DELETE'] as const
}

export function getDeleteBackupsBackupIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.backups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.backups>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.backups>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteBackupsBackupIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteBackupsBackupId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.backups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backups>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.backups>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.backups>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteBackupsBackupIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostBackupsBackupIdCreateIndexMutationKey() {
  return ['backups', '/backups/{backup_id}/create-index', 'POST'] as const
}

export function getPostBackupsBackupIdCreateIndexMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backups>['create-index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.backups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.backups>['create-index']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.backups>['create-index']['post']>[0]
      options?: Parameters<ReturnType<typeof client.backups>['create-index']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBackupsBackupIdCreateIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.backups(params)['create-index'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostBackupsBackupIdCreateIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.backups>['create-index']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.backups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.backups>['create-index']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.backups>['create-index']['post']>[0]
          options?: Parameters<ReturnType<typeof client.backups>['create-index']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostBackupsBackupIdCreateIndexMutationOptions<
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

export function getRestoreJobsQueryKey(
  options?: Parameters<(typeof client)['restore-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['restore-jobs', '/restore-jobs', keyArgs] as const
}

export function getRestoreJobsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(options?: Parameters<(typeof client)['restore-jobs']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getRestoreJobsQueryKey>
  >({
    queryKey: getRestoreJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['restore-jobs'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRestoreJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['restore-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestoreJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestoreJobs<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['restore-jobs']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['restore-jobs']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestoreJobsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getRestoreJobsJobIdQueryKey(
  params: Parameters<(typeof client)['restore-jobs']>[0],
) {
  return ['restore-jobs', '/restore-jobs/{job_id}', params] as const
}

export function getRestoreJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getRestoreJobsJobIdQueryKey>
  >({
    queryKey: getRestoreJobsJobIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['restore-jobs'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useRestoreJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getRestoreJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseRestoreJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['restore-jobs']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['restore-jobs']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getRestoreJobsJobIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['restore-jobs']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getRestoreJobsJobIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getCollectionsCollectionNameQueryKey(
  params: Parameters<typeof client.collections>[0],
) {
  return ['collections', '/collections/{collection_name}', params] as const
}

export function getCollectionsCollectionNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCollectionsCollectionNameQueryKey>
  >({
    queryKey: getCollectionsCollectionNameQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCollectionsCollectionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCollectionsCollectionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCollectionsCollectionName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCollectionsCollectionNameQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCollectionsCollectionNameQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCollectionsCollectionNameMutationKey() {
  return ['collections', '/collections/{collection_name}', 'DELETE'] as const
}

export function getDeleteCollectionsCollectionNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.collections>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCollectionsCollectionNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCollectionsCollectionName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.collections>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.collections>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.collections>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCollectionsCollectionNameMutationOptions<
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
