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

export function getCacheKey() {
  return ['cache'] as const
}

export function getCollaboratorsKey() {
  return ['collaborators'] as const
}

export function getEnvironmentKey() {
  return ['environment'] as const
}

export function getFileKey() {
  return ['file'] as const
}

export function getNoTagsSpecKey() {
  return ['no_tags_spec'] as const
}

export function getOutlineSchemaKey() {
  return ['outline-schema'] as const
}

export function getPermissionTypesKey() {
  return ['permission_types'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getViewsKey() {
  return ['views'] as const
}

export function getIdKey() {
  return ['{id}'] as const
}

export function getIndexQueryKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function getPostCacheMutationKey() {
  return ['cache', '/cache', 'POST'] as const
}

export function getPostCacheMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cache.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cache.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cache.post>[0]
      options?: Parameters<typeof client.cache.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCacheMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cache.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCache<
  TError = Exclude<Awaited<ReturnType<typeof client.cache.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.cache.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.cache.post>[0]
          options?: Parameters<typeof client.cache.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCacheMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCacheNonceQueryKey(params: Parameters<typeof client.cache>[0]) {
  return ['cache', '/cache/{nonce}', params] as const
}

export function getCacheNonceQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cache>[0],
  options?: Parameters<ReturnType<typeof client.cache>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCacheNonceQueryKey>
  >({
    queryKey: getCacheNonceQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .cache(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCacheNonce<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cache>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCacheNonceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cache>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getCacheNonceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseCacheNonce<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.cache>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCacheNonceQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cache>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getCacheNonceQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostCollaboratorsMutationKey() {
  return ['collaborators', '/collaborators', 'POST'] as const
}

export function getPostCollaboratorsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborators.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.collaborators.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.collaborators.post>[0]
      options?: Parameters<typeof client.collaborators.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollaboratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collaborators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollaborators<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborators.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.collaborators.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.collaborators.post>[0]
          options?: Parameters<typeof client.collaborators.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCollaboratorsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEnvironmentIndexQueryKey() {
  return ['environment', '/environment/'] as const
}

export function getEnvironmentIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environment.get>>['error'], null>,
>(options?: Parameters<typeof client.environment.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEnvironmentIndexQueryKey>
  >({
    queryKey: getEnvironmentIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.environment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useEnvironmentIndex<
  TData = Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getEnvironmentIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseEnvironmentIndex<
  TData = Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environment.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getEnvironmentIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environment.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getEnvironmentIndexQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostFileMutationKey() {
  return ['file', '/file', 'POST'] as const
}

export function getPostFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.file.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.file.post>[0]
      options?: Parameters<typeof client.file.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFile<
  TError = Exclude<Awaited<ReturnType<typeof client.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.file.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.file.post>[0]
          options?: Parameters<typeof client.file.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFileMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostFileJsonMutationKey() {
  return ['file', '/file/json', 'POST'] as const
}

export function getPostFileJsonMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.file.json.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.file.json.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.file.json.post>[0]
      options?: Parameters<typeof client.file.json.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFileJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.file.json.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFileJson<
  TError = Exclude<Awaited<ReturnType<typeof client.file.json.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.file.json.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.file.json.post>[0]
          options?: Parameters<typeof client.file.json.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFileJsonMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getNoTagsSpecQueryKey() {
  return ['no_tags_spec', '/no_tags_spec'] as const
}

export function getNoTagsSpecQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.no_tags_spec.get>>['error'], null>,
>(options?: Parameters<typeof client.no_tags_spec.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNoTagsSpecQueryKey>
  >({
    queryKey: getNoTagsSpecQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.no_tags_spec.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useNoTagsSpec<
  TData = Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.no_tags_spec.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNoTagsSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.no_tags_spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getNoTagsSpecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseNoTagsSpec<
  TData = Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.no_tags_spec.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getNoTagsSpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.no_tags_spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getNoTagsSpecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getOutlineSchemaSchemaVersionStoryOutlineJsonQueryKey(
  params: Parameters<(typeof client)['outline-schema']>[0],
) {
  return ['outline-schema', '/outline-schema/{schema_version}/story-outline.json', params] as const
}

export function getOutlineSchemaSchemaVersionStoryOutlineJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['outline-schema']>[0],
  options?: Parameters<
    ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getOutlineSchemaSchemaVersionStoryOutlineJsonQueryKey>
  >({
    queryKey: getOutlineSchemaSchemaVersionStoryOutlineJsonQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['outline-schema'](params)['story-outline.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useOutlineSchemaSchemaVersionStoryOutlineJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['outline-schema']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutlineSchemaSchemaVersionStoryOutlineJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getOutlineSchemaSchemaVersionStoryOutlineJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseOutlineSchemaSchemaVersionStoryOutlineJson<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['outline-schema']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getOutlineSchemaSchemaVersionStoryOutlineJsonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getOutlineSchemaSchemaVersionStoryOutlineJsonQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPermissionTypesQueryKey() {
  return ['permission_types', '/permission_types'] as const
}

export function getPermissionTypesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permission_types.get>>['error'], null>,
>(options?: Parameters<typeof client.permission_types.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getPermissionTypesQueryKey>
  >({
    queryKey: getPermissionTypesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.permission_types.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function usePermissionTypes<
  TData = Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permission_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permission_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getPermissionTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspensePermissionTypes<
  TData = Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permission_types.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getPermissionTypesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permission_types.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getPermissionTypesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getSessionsSessionIdQueryKey(
  params: Parameters<typeof client.sessions>[0],
  options?: Parameters<ReturnType<typeof client.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/{session_id}', params, keyArgs] as const
}

export function getSessionsSessionIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: Parameters<ReturnType<typeof client.sessions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsSessionIdQueryKey>
  >({
    queryKey: getSessionsSessionIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sessions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getSessionsSessionIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteSessionsSessionIdMutationKey() {
  return ['sessions', '/sessions/{session_id}', 'DELETE'] as const
}

export function getDeleteSessionsSessionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.sessions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.sessions>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.sessions>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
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

export function getSessionsSessionIdViewsQueryKey(params: Parameters<typeof client.sessions>[0]) {
  return ['sessions', '/sessions/{session_id}/views', params] as const
}

export function getSessionsSessionIdViewsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: Parameters<ReturnType<typeof client.sessions>['views']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSessionsSessionIdViewsQueryKey>
  >({
    queryKey: getSessionsSessionIdViewsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .sessions(params)
        .views.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useSessionsSessionIdViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getSessionsSessionIdViewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseSessionsSessionIdViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getSessionsSessionIdViewsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['views']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getSessionsSessionIdViewsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostSessionsSessionIdViewsMutationKey() {
  return ['sessions', '/sessions/{session_id}/views', 'POST'] as const
}

export function getPostSessionsSessionIdViewsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.sessions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['views']['post']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['views']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsSessionIdViewsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(params).views.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessionsSessionIdViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client.sessions>['views']['post']>[0]
          options?: Parameters<ReturnType<typeof client.sessions>['views']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostSessionsSessionIdViewsMutationOptions<TError, TOnMutateResult>(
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

export function getViewsViewIdQueryKey(params: Parameters<typeof client.views>[0]) {
  return ['views', '/views/{view_id}', params] as const
}

export function getViewsViewIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.views>[0],
  options?: Parameters<ReturnType<typeof client.views>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getViewsViewIdQueryKey>
  >({
    queryKey: getViewsViewIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .views(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useViewsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.views>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getViewsViewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseViewsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.views>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getViewsViewIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.views>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getViewsViewIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getDeleteViewsViewIdMutationKey() {
  return ['views', '/views/{view_id}', 'DELETE'] as const
}

export function getDeleteViewsViewIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.views>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.views>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.views>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteViewsViewIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.views(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteViewsViewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.views>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.views>['delete']>[0]
          options?: Parameters<ReturnType<typeof client.views>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteViewsViewIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{id}', '/{id}', params, keyArgs] as const
}

export function getIdQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIdQueryKey>
  >({
    queryKey: getIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPutIdMutationKey() {
  return ['{id}', '/{id}', 'PUT'] as const
}

export function getPutIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['put']>[0]
      options?: Parameters<ReturnType<typeof client>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['put']>[0]
          options?: Parameters<ReturnType<typeof client>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteIdMutationKey() {
  return ['{id}', '/{id}', 'DELETE'] as const
}

export function getDeleteIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['delete']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['delete']>[0]
      options?: Parameters<ReturnType<typeof client>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<ReturnType<typeof client>['delete']>>, { error: null }>['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client>['delete']>[0]
          options?: Parameters<ReturnType<typeof client>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdAnalyticsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/analytics', params] as const
}

export function getIdAnalyticsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['analytics']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdAnalyticsQueryKey>
  >({
    queryKey: getIdAnalyticsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).analytics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdAnalyticsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdAnalyticsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['analytics']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdAnalyticsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIdCollaboratorsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/collaborators', params] as const
}

export function getIdCollaboratorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['collaborators']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdCollaboratorsQueryKey>
  >({
    queryKey: getIdCollaboratorsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).collaborators.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdCollaboratorsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdCollaboratorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collaborators']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdCollaboratorsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIdCollaboratorsMutationKey() {
  return ['{id}', '/{id}/collaborators', 'POST'] as const
}

export function getPostIdCollaboratorsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['collaborators']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['collaborators']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['collaborators']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdCollaboratorsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).collaborators.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collaborators']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['collaborators']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['collaborators']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdCollaboratorsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']['authorize']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>[0],
) {
  return [
    '{id}',
    '/{id}/collaborators/authorize/{story_collaborator_userid}/{permissiontype}',
    params,
    params2,
    params3,
  ] as const
}

export function getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']['authorize']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryKey>
  >({
    queryKey: getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryKey(
      params,
      params2,
      params3,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .collaborators.authorize(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']['authorize']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']['authorize']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryOptions<
        TData,
        TError
      >(params, params2, params3, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostIdCollaboratorsInactiveMutationKey() {
  return ['{id}', '/{id}/collaborators/inactive', 'POST'] as const
}

export function getPostIdCollaboratorsInactiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['inactive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['collaborators']['inactive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['collaborators']['inactive']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['collaborators']['inactive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdCollaboratorsInactiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).collaborators.inactive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdCollaboratorsInactive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['inactive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['collaborators']['inactive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['collaborators']['inactive']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['collaborators']['inactive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdCollaboratorsInactiveMutationOptions<TError, TOnMutateResult>(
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

export function getIdCollaboratorsStoryCollaboratorUseridQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
) {
  return ['{id}', '/{id}/collaborators/{story_collaborator_userid}', params, params2] as const
}

export function getIdCollaboratorsStoryCollaboratorUseridQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdCollaboratorsStoryCollaboratorUseridQueryKey>
  >({
    queryKey: getIdCollaboratorsStoryCollaboratorUseridQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .collaborators(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdCollaboratorsStoryCollaboratorUserid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdCollaboratorsStoryCollaboratorUseridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdCollaboratorsStoryCollaboratorUseridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdCollaboratorsStoryCollaboratorUserid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdCollaboratorsStoryCollaboratorUseridQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdCollaboratorsStoryCollaboratorUseridQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPutIdCollaboratorsStoryCollaboratorUseridMutationKey() {
  return ['{id}', '/{id}/collaborators/{story_collaborator_userid}', 'PUT'] as const
}

export function getPutIdCollaboratorsStoryCollaboratorUseridMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['put']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutIdCollaboratorsStoryCollaboratorUseridMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).collaborators(params2).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutIdCollaboratorsStoryCollaboratorUserid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['put']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['put']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['put']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutIdCollaboratorsStoryCollaboratorUseridMutationOptions<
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

export function getDeleteIdCollaboratorsStoryCollaboratorUseridMutationKey() {
  return ['{id}', '/{id}/collaborators/{story_collaborator_userid}', 'DELETE'] as const
}

export function getDeleteIdCollaboratorsStoryCollaboratorUseridMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIdCollaboratorsStoryCollaboratorUseridMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).collaborators(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIdCollaboratorsStoryCollaboratorUserid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIdCollaboratorsStoryCollaboratorUseridMutationOptions<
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

export function getIdEventsQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/events', params] as const
}

export function getIdEventsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['events']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdEventsQueryKey>
  >({
    queryKey: getIdEventsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdEventsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdEventsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIdEventsMutationKey() {
  return ['{id}', '/{id}/events', 'POST'] as const
}

export function getPostIdEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['events']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['events']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['events']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdEvents<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['events']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['events']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['events']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdEventsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostIdFileMutationKey() {
  return ['{id}', '/{id}/file', 'POST'] as const
}

export function getPostIdFileMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['file']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['file']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdFile<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['file']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['file']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['file']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['file']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdFileOoxmlAutomationIdQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['file']>[0],
) {
  return ['{id}', '/{id}/file/{ooxml_automation_id}', params, params2] as const
}

export function getIdFileOoxmlAutomationIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['file']>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>['file']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdFileOoxmlAutomationIdQueryKey>
  >({
    queryKey: getIdFileOoxmlAutomationIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)
        .file(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useIdFileOoxmlAutomationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['file']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdFileOoxmlAutomationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['file']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getIdFileOoxmlAutomationIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseIdFileOoxmlAutomationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['file']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdFileOoxmlAutomationIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['file']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getIdFileOoxmlAutomationIdQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteIdFileOoxmlAutomationIdMutationKey() {
  return ['{id}', '/{id}/file/{ooxml_automation_id}', 'DELETE'] as const
}

export function getDeleteIdFileOoxmlAutomationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>['file']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>['file']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>['file']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteIdFileOoxmlAutomationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).file(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteIdFileOoxmlAutomationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>['file']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['delete']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<ReturnType<typeof client>['file']>['delete']>[0]
          options?: Parameters<ReturnType<ReturnType<typeof client>['file']>['delete']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteIdFileOoxmlAutomationIdMutationOptions<TError, TOnMutateResult>(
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

export function getIdMessagesQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/messages', params] as const
}

export function getIdMessagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['messages']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdMessagesQueryKey>
  >({
    queryKey: getIdMessagesQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).messages.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdMessagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdMessagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['messages']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdMessagesQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIdMessagesMutationKey() {
  return ['{id}', '/{id}/messages', 'POST'] as const
}

export function getPostIdMessagesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['messages']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['messages']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['messages']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdMessagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).messages.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['messages']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['messages']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['messages']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdMessagesMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdOutlineQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/outline', params] as const
}

export function getIdOutlineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['outline']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdOutlineQueryKey>
  >({
    queryKey: getIdOutlineQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).outline.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdOutline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdOutlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['outline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdOutlineQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdOutline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdOutlineQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['outline']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdOutlineQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIdOutlineMutationKey() {
  return ['{id}', '/{id}/outline', 'POST'] as const
}

export function getPostIdOutlineMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['outline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['outline']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['outline']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['outline']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdOutlineMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).outline.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdOutline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['outline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['outline']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['outline']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['outline']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdOutlineMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdPublicIndexQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/public/', params] as const
}

export function getIdPublicIndexQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['public']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdPublicIndexQueryKey>
  >({
    queryKey: getIdPublicIndexQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).public.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdPublicIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdPublicIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdPublicIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdPublicIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdPublicIndexQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['public']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdPublicIndexQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIdRevealQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/reveal', params] as const
}

export function getIdRevealQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['reveal']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdRevealQueryKey>
  >({
    queryKey: getIdRevealQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).reveal.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdRevealQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['reveal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdRevealQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdRevealQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['reveal']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdRevealQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIdSessionsQueryKey(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['{id}', '/{id}/sessions', params, keyArgs] as const
}

export function getIdSessionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdSessionsQueryKey>
  >({
    queryKey: getIdSessionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).sessions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdSessionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdSessionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdSessionsQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostIdSessionsMutationKey() {
  return ['{id}', '/{id}/sessions', 'POST'] as const
}

export function getPostIdSessionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['sessions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client>['sessions']['post']>[0]
      options?: Parameters<ReturnType<typeof client>['sessions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostIdSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['sessions']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<typeof client>['sessions']['post']>[0]
          options?: Parameters<ReturnType<typeof client>['sessions']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostIdSessionsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getIdStatusQueryKey(params: Parameters<typeof client>[0]) {
  return ['{id}', '/{id}/status', params] as const
}

export function getIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: Parameters<ReturnType<typeof client>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIdStatusQueryKey>
  >({
    queryKey: getIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getIdStatusQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getIdStatusQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
