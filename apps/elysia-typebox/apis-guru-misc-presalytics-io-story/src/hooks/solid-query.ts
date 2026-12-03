import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
          TError,
          { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIndexMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostCache<
  TError = Exclude<Awaited<ReturnType<typeof client.cache.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cache.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cache.post>[0]
            options?: Parameters<typeof client.cache.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCacheMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCacheNonce<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.cache>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.cache>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCacheNonceQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.cache>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCacheNonceQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostCollaborators<
  TError = Exclude<Awaited<ReturnType<typeof client.collaborators.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.collaborators.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.collaborators.post>[0]
            options?: Parameters<typeof client.collaborators.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCollaboratorsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createEnvironmentIndex<
  TData = Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.environment.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.environment.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getEnvironmentIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.environment.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEnvironmentIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createPostFile<
  TError = Exclude<Awaited<ReturnType<typeof client.file.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.file.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.file.post>[0]
            options?: Parameters<typeof client.file.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostFileJson<
  TError = Exclude<Awaited<ReturnType<typeof client.file.json.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.file.json.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.file.json.post>[0]
            options?: Parameters<typeof client.file.json.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFileJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createNoTagsSpec<
  TData = Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.no_tags_spec.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.no_tags_spec.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNoTagsSpecQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.no_tags_spec.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNoTagsSpecQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createOutlineSchemaSchemaVersionStoryOutlineJson<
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
  params: () => Parameters<(typeof client)['outline-schema']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getOutlineSchemaSchemaVersionStoryOutlineJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client)['outline-schema']>['story-outline.json']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getOutlineSchemaSchemaVersionStoryOutlineJsonQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPermissionTypes<
  TData = Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.permission_types.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.permission_types.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getPermissionTypesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.permission_types.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getPermissionTypesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSessionsSessionIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSessionsSessionIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteSessionsSessionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteSessionsSessionIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createSessionsSessionIdViews<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSessionsSessionIdViewsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.sessions>['views']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSessionsSessionIdViewsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostSessionsSessionIdViews<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['views']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.sessions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSessionsSessionIdViewsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createViewsViewId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.views>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.views>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getViewsViewIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.views>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getViewsViewIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createDeleteViewsViewId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.views>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.views>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteViewsViewIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createId<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPutId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['delete']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdAnalytics<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['analytics']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdAnalyticsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['analytics']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdAnalyticsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createIdCollaborators<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['collaborators']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdCollaboratorsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['collaborators']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdCollaboratorsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostIdCollaborators<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdCollaboratorsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontype<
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
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['collaborators']['authorize']>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client>['collaborators']['authorize']>
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<
            typeof getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryKey
          >
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client>['collaborators']['authorize']>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdCollaboratorsAuthorizeStoryCollaboratorUseridPermissiontypeQueryOptions<
        TData,
        TError
      >(params(), params2(), params3(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostIdCollaboratorsInactive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['collaborators']['inactive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdCollaboratorsInactiveMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdCollaboratorsStoryCollaboratorUserid<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdCollaboratorsStoryCollaboratorUseridQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdCollaboratorsStoryCollaboratorUseridQueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createPutIdCollaboratorsStoryCollaboratorUserid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPutIdCollaboratorsStoryCollaboratorUseridMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createDeleteIdCollaboratorsStoryCollaboratorUserid<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['collaborators']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>['collaborators']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client>['collaborators']>['delete']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIdCollaboratorsStoryCollaboratorUseridMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdEventsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['events']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdEventsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostIdEvents<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['events']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdEventsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostIdFile<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['file']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdFileMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdFileOoxmlAutomationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['file']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdFileOoxmlAutomationIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>['file']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIdFileOoxmlAutomationIdQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createDeleteIdFileOoxmlAutomationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>['file']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>['file']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeleteIdFileOoxmlAutomationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params(), params2())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdMessages<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['messages']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdMessagesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['messages']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdMessagesQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['messages']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdMessagesMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdOutline<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['outline']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdOutlineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['outline']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdOutlineQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostIdOutline<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['outline']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdOutlineMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdPublicIndex<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['public']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdPublicIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['public']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdPublicIndexQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createIdReveal<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['reveal']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdRevealQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['reveal']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdRevealQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createIdSessions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['sessions']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdSessionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['sessions']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdSessionsQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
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

export function createPostIdSessions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['sessions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostIdSessionsMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIdStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
