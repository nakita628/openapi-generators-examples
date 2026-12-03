import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInternalKey() {
  return ['internal'] as const
}

export function getApiAssetsQueryKey(options?: Parameters<typeof client.api.assets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets', keyArgs] as const
}

export function getApiAssetsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.get>>['error'], null>,
>(options?: Parameters<typeof client.api.assets.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsQueryKey>
  >({
    queryKey: getApiAssetsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAssets<
  TData = Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAssetsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiAssetsMutationKey() {
  return ['api', '/api/assets', 'POST'] as const
}

export function getPostApiAssetsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.assets.post>[0]
      options?: Parameters<typeof client.api.assets.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.assets.post>[0]
            options?: Parameters<typeof client.api.assets.post>[1]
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
    const mutationDefaults = getPostApiAssetsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAssetsIdQueryKey(params: Parameters<typeof client.api.assets>[0]) {
  return ['api', '/api/assets/{id}', params] as const
}

export function getApiAssetsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsIdQueryKey>
  >({
    queryKey: getApiAssetsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .assets(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAssetsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAssetsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPutApiAssetsIdMutationKey() {
  return ['api', '/api/assets/{id}', 'PUT'] as const
}

export function getPutApiAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.assets>['put']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutApiAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutApiAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.assets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.api.assets>['put']>[1]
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
    const mutationDefaults = getPutApiAssetsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAssetsIdMutationKey() {
  return ['api', '/api/assets/{id}', 'DELETE'] as const
}

export function getDeleteApiAssetsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAssetsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAssetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.assets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.assets>['delete']>[1]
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
    const mutationDefaults = getDeleteApiAssetsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAssetsIdContentQueryKey(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets/{id}/content', params, keyArgs] as const
}

export function getApiAssetsIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets>[0],
  options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsIdContentQueryKey>
  >({
    queryKey: getApiAssetsIdContentQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .assets(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiAssetsIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAssetsIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiAssetsIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAssetsIdTagsMutationKey() {
  return ['api', '/api/assets/{id}/tags', 'POST'] as const
}

export function getPostApiAssetsIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAssetsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.assets>['tags']['post']>[1]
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
    const mutationDefaults = getPostApiAssetsIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiAssetsIdTagsMutationKey() {
  return ['api', '/api/assets/{id}/tags', 'DELETE'] as const
}

export function getDeleteApiAssetsIdTagsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.assets>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiAssetsIdTagsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets(params).tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiAssetsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.assets>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.assets>['tags']['delete']>[1]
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
    const mutationDefaults = getDeleteApiAssetsIdTagsMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAssetsFromHashMutationKey() {
  return ['api', '/api/assets/from-hash', 'POST'] as const
}

export function getPostApiAssetsFromHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.api.assets)['from-hash']['post']>[0]
      options?: Parameters<(typeof client.api.assets)['from-hash']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsFromHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets['from-hash'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAssetsFromHash<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.api.assets)['from-hash']['post']>[0]
            options?: Parameters<(typeof client.api.assets)['from-hash']['post']>[1]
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
    const mutationDefaults = getPostApiAssetsFromHashMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getHeadApiAssetsHashHashQueryKey(
  params: Parameters<typeof client.api.assets.hash>[0],
) {
  return ['api', '/api/assets/hash/{hash}', params] as const
}

export function getHeadApiAssetsHashHashQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.assets.hash>[0],
  options?: Parameters<ReturnType<typeof client.api.assets.hash>['head']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getHeadApiAssetsHashHashQueryKey>
  >({
    queryKey: getHeadApiAssetsHashHashQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets
        .hash(params)
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createHeadApiAssetsHashHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.assets.hash>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getHeadApiAssetsHashHashQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets.hash>['head']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getHeadApiAssetsHashHashQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiAssetsPruneMutationKey() {
  return ['api', '/api/assets/prune', 'POST'] as const
}

export function getPostApiAssetsPruneMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.prune.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.prune.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.assets.prune.post>[0]
      options?: Parameters<typeof client.api.assets.prune.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsPruneMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.prune.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAssetsPrune<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.prune.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.assets.prune.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.assets.prune.post>[0]
            options?: Parameters<typeof client.api.assets.prune.post>[1]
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
    const mutationDefaults = getPostApiAssetsPruneMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAssetsSeedMutationKey() {
  return ['api', '/api/assets/seed', 'POST'] as const
}

export function getPostApiAssetsSeedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.seed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.assets.seed.post>[0]
      options?: Parameters<typeof client.api.assets.seed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsSeedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.seed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAssetsSeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.seed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.assets.seed.post>[0]
            options?: Parameters<typeof client.api.assets.seed.post>[1]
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
    const mutationDefaults = getPostApiAssetsSeedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiAssetsSeedCancelMutationKey() {
  return ['api', '/api/assets/seed/cancel', 'POST'] as const
}

export function getPostApiAssetsSeedCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.api.assets.seed.cancel.post>[0]
      options?: Parameters<typeof client.api.assets.seed.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiAssetsSeedCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.assets.seed.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiAssetsSeedCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.api.assets.seed.cancel.post>[0]
            options?: Parameters<typeof client.api.assets.seed.cancel.post>[1]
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
    const mutationDefaults = getPostApiAssetsSeedCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiAssetsSeedStatusQueryKey() {
  return ['api', '/api/assets/seed/status'] as const
}

export function getApiAssetsSeedStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>['error'], null>,
>(options?: Parameters<typeof client.api.assets.seed.status.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsSeedStatusQueryKey>
  >({
    queryKey: getApiAssetsSeedStatusQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets.seed.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAssetsSeedStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAssetsSeedStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.seed.status.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAssetsSeedStatusQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiAssetsTagsRefineQueryKey(
  options?: Parameters<typeof client.api.assets.tags.refine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets/tags/refine', keyArgs] as const
}

export function getApiAssetsTagsRefineQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>['error'], null>,
>(options?: Parameters<typeof client.api.assets.tags.refine.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiAssetsTagsRefineQueryKey>
  >({
    queryKey: getApiAssetsTagsRefineQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.assets.tags.refine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiAssetsTagsRefine<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiAssetsTagsRefineQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.tags.refine.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiAssetsTagsRefineQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiBillingChurnkeyAuthQueryKey() {
  return ['api', '/api/billing/churnkey/auth'] as const
}

export function getApiBillingChurnkeyAuthQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>['error'], null>,
>(options?: Parameters<typeof client.api.billing.churnkey.auth.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiBillingChurnkeyAuthQueryKey>
  >({
    queryKey: getApiBillingChurnkeyAuthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.billing.churnkey.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiBillingChurnkeyAuth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiBillingChurnkeyAuthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billing.churnkey.auth.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiBillingChurnkeyAuthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiDefaultWorkflowQueryKey() {
  return ['api', '/api/default_workflow'] as const
}

export function getApiDefaultWorkflowQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.default_workflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.default_workflow.get>>['error'], null>,
>(options?: Parameters<typeof client.api.default_workflow.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.default_workflow.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDefaultWorkflowQueryKey>
  >({
    queryKey: getApiDefaultWorkflowQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.default_workflow.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiDefaultWorkflow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.default_workflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.default_workflow.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.default_workflow.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDefaultWorkflowQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.default_workflow.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDefaultWorkflowQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiDeployBundleMutationKey() {
  return ['api', '/api/deploy/bundle', 'POST'] as const
}

export function getPostApiDeployBundleMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.deploy.bundle.post>[0]
      options?: Parameters<typeof client.api.deploy.bundle.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiDeployBundleMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.deploy.bundle.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiDeployBundle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.deploy.bundle.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.deploy.bundle.post>[0]
            options?: Parameters<typeof client.api.deploy.bundle.post>[1]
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
    const mutationDefaults = getPostApiDeployBundleMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiDeploySummaryQueryKey() {
  return ['api', '/api/deploy/summary'] as const
}

export function getApiDeploySummaryQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.summary.get>>['error'], null>,
>(options?: Parameters<typeof client.api.deploy.summary.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.deploy.summary.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiDeploySummaryQueryKey>
  >({
    queryKey: getApiDeploySummaryQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.deploy.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiDeploySummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.summary.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiDeploySummaryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.deploy.summary.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiDeploySummaryQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiEmbeddingsQueryKey() {
  return ['api', '/api/embeddings'] as const
}

export function getApiEmbeddingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.embeddings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiEmbeddingsQueryKey>
  >({
    queryKey: getApiEmbeddingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.embeddings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiEmbeddings<
  TData = Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiEmbeddingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.embeddings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiEmbeddingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiExperimentModelsQueryKey() {
  return ['api', '/api/experiment/models'] as const
}

export function getApiExperimentModelsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.experiment.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.experiment.models.get>>['error'], null>,
>(options?: Parameters<typeof client.api.experiment.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.experiment.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiExperimentModelsQueryKey>
  >({
    queryKey: getApiExperimentModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.experiment.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiExperimentModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.experiment.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.experiment.models.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.experiment.models.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiExperimentModelsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.experiment.models.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiExperimentModelsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiExperimentModelsFolderQueryKey(
  params: Parameters<typeof client.api.experiment.models>[0],
) {
  return ['api', '/api/experiment/models/{folder}', params] as const
}

export function getApiExperimentModelsFolderQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.experiment.models>[0],
  options?: Parameters<ReturnType<typeof client.api.experiment.models>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiExperimentModelsFolderQueryKey>
  >({
    queryKey: getApiExperimentModelsFolderQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.experiment
        .models(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiExperimentModelsFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.experiment.models>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiExperimentModelsFolderQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.experiment.models>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiExperimentModelsFolderQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiExtensionsQueryKey() {
  return ['api', '/api/extensions'] as const
}

export function getApiExtensionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.extensions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.extensions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiExtensionsQueryKey>
  >({
    queryKey: getApiExtensionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.extensions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiExtensionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.extensions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiExtensionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiFeaturesQueryKey() {
  return ['api', '/api/features'] as const
}

export function getApiFeaturesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.features.get>>['error'], null>,
>(options?: Parameters<typeof client.api.features.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiFeaturesQueryKey>
  >({
    queryKey: getApiFeaturesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.features.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiFeaturesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.features.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiFeaturesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiFeedbackMutationKey() {
  return ['api', '/api/feedback', 'POST'] as const
}

export function getPostApiFeedbackMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.feedback.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.feedback.post>[0]
      options?: Parameters<typeof client.api.feedback.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFeedbackMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.feedback.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.feedback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.feedback.post>[0]
            options?: Parameters<typeof client.api.feedback.post>[1]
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
    const mutationDefaults = getPostApiFeedbackMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiFilesMaskLayersQueryKey(
  options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/files/mask-layers', keyArgs] as const
}

export function getApiFilesMaskLayersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiFilesMaskLayersQueryKey>
  >({
    queryKey: getApiFilesMaskLayersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.files['mask-layers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiFilesMaskLayers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiFilesMaskLayersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiFilesMaskLayersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiFreeMutationKey() {
  return ['api', '/api/free', 'POST'] as const
}

export function getPostApiFreeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.free.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.free.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.free.post>[0]
      options?: Parameters<typeof client.api.free.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiFreeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.free.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiFree<
  TError = Exclude<Awaited<ReturnType<typeof client.api.free.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.free.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.free.post>[0]
            options?: Parameters<typeof client.api.free.post>[1]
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
    const mutationDefaults = getPostApiFreeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiGlobalSubgraphsQueryKey() {
  return ['api', '/api/global_subgraphs'] as const
}

export function getApiGlobalSubgraphsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.global_subgraphs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiGlobalSubgraphsQueryKey>
  >({
    queryKey: getApiGlobalSubgraphsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.global_subgraphs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiGlobalSubgraphs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGlobalSubgraphsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.global_subgraphs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiGlobalSubgraphsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiGlobalSubgraphsIdQueryKey(
  params: Parameters<typeof client.api.global_subgraphs>[0],
) {
  return ['api', '/api/global_subgraphs/{id}', params] as const
}

export function getApiGlobalSubgraphsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.global_subgraphs>[0],
  options?: Parameters<ReturnType<typeof client.api.global_subgraphs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiGlobalSubgraphsIdQueryKey>
  >({
    queryKey: getApiGlobalSubgraphsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .global_subgraphs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiGlobalSubgraphsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.global_subgraphs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiGlobalSubgraphsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.global_subgraphs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiGlobalSubgraphsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiHistoryMutationKey() {
  return ['api', '/api/history', 'POST'] as const
}

export function getPostApiHistoryMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.history.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.history.post>[0]
      options?: Parameters<typeof client.api.history.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiHistoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.history.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.history.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.history.post>[0]
            options?: Parameters<typeof client.api.history.post>[1]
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
    const mutationDefaults = getPostApiHistoryMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiHistoryV2QueryKey(options?: Parameters<typeof client.api.history_v2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/history_v2', keyArgs] as const
}

export function getApiHistoryV2QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.history_v2.get>>['error'], null>,
>(options?: Parameters<typeof client.api.history_v2.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiHistoryV2QueryKey>
  >({
    queryKey: getApiHistoryV2QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.history_v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiHistoryV2<
  TData = Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.history_v2.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiHistoryV2QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.history_v2.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiHistoryV2QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiHistoryV2PromptIdQueryKey(
  params: Parameters<typeof client.api.history_v2>[0],
) {
  return ['api', '/api/history_v2/{prompt_id}', params] as const
}

export function getApiHistoryV2PromptIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.history_v2>[0],
  options?: Parameters<ReturnType<typeof client.api.history_v2>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiHistoryV2PromptIdQueryKey>
  >({
    queryKey: getApiHistoryV2PromptIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .history_v2(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiHistoryV2PromptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.history_v2>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiHistoryV2PromptIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.history_v2>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiHistoryV2PromptIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getApiI18nQueryKey() {
  return ['api', '/api/i18n'] as const
}

export function getApiI18nQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.i18n.get>>['error'], null>,
>(options?: Parameters<typeof client.api.i18n.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiI18nQueryKey>
  >({
    queryKey: getApiI18nQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.i18n.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiI18n<
  TData = Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.i18n.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiI18nQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.i18n.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiI18nQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiInterruptMutationKey() {
  return ['api', '/api/interrupt', 'POST'] as const
}

export function getPostApiInterruptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.interrupt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.interrupt.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.api.interrupt.post>[0]
      options?: Parameters<typeof client.api.interrupt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiInterruptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.interrupt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiInterrupt<
  TError = Exclude<Awaited<ReturnType<typeof client.api.interrupt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.interrupt.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.interrupt.post>[0]
            options?: Parameters<typeof client.api.interrupt.post>[1]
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
    const mutationDefaults = getPostApiInterruptMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiJobJobIdStatusQueryKey(params: Parameters<typeof client.api.job>[0]) {
  return ['api', '/api/job/{job_id}/status', params] as const
}

export function getApiJobJobIdStatusQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.job>[0],
  options?: Parameters<ReturnType<typeof client.api.job>['status']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobJobIdStatusQueryKey>
  >({
    queryKey: getApiJobJobIdStatusQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .job(params)
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobJobIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.job>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobJobIdStatusQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.job>['status']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiJobJobIdStatusQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiJobsQueryKey(options?: Parameters<typeof client.api.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs', keyArgs] as const
}

export function getApiJobsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.jobs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsQueryKey>
  >({
    queryKey: getApiJobsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiJobsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiJobsJobIdQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{job_id}', params, keyArgs] as const
}

export function getApiJobsJobIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsJobIdQueryKey>
  >({
    queryKey: getApiJobsJobIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsJobIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiJobsJobIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getApiJobsJobIdAssetsQueryKey(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{job_id}/assets', params, keyArgs] as const
}

export function getApiJobsJobIdAssetsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.jobs>[0],
  options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiJobsJobIdAssetsQueryKey>
  >({
    queryKey: getApiJobsJobIdAssetsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .jobs(params)
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiJobsJobIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiJobsJobIdAssetsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiJobsJobIdAssetsQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiJobsJobIdCancelMutationKey() {
  return ['api', '/api/jobs/{job_id}/cancel', 'POST'] as const
}

export function getPostApiJobsJobIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.jobs>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsJobIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs(params).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.jobs>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.jobs>['cancel']['post']>[1]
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
    const mutationDefaults = getPostApiJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiJobsCancelMutationKey() {
  return ['api', '/api/jobs/cancel', 'POST'] as const
}

export function getPostApiJobsCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.jobs.cancel.post>[0]
      options?: Parameters<typeof client.api.jobs.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiJobsCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.jobs.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiJobsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.jobs.cancel.post>[0]
            options?: Parameters<typeof client.api.jobs.cancel.post>[1]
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
    const mutationDefaults = getPostApiJobsCancelMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiNodeReplacementsQueryKey() {
  return ['api', '/api/node_replacements'] as const
}

export function getApiNodeReplacementsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.node_replacements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.node_replacements.get>>['error'], null>,
>(options?: Parameters<typeof client.api.node_replacements.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.node_replacements.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiNodeReplacementsQueryKey>
  >({
    queryKey: getApiNodeReplacementsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.node_replacements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiNodeReplacements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.node_replacements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.node_replacements.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.node_replacements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiNodeReplacementsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.node_replacements.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiNodeReplacementsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiObjectInfoQueryKey() {
  return ['api', '/api/object_info'] as const
}

export function getApiObjectInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.object_info.get>>['error'], null>,
>(options?: Parameters<typeof client.api.object_info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiObjectInfoQueryKey>
  >({
    queryKey: getApiObjectInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.object_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiObjectInfo<
  TData = Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.object_info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiObjectInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.object_info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiObjectInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiPromptQueryKey() {
  return ['api', '/api/prompt'] as const
}

export function getApiPromptQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.get>>['error'], null>,
>(options?: Parameters<typeof client.api.prompt.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiPromptQueryKey>
  >({
    queryKey: getApiPromptQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.prompt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiPrompt<
  TData = Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiPromptQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prompt.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiPromptQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiPromptMutationKey() {
  return ['api', '/api/prompt', 'POST'] as const
}

export function getPostApiPromptMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.prompt.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.prompt.post>[0]
      options?: Parameters<typeof client.api.prompt.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiPromptMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.prompt.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiPrompt<
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.prompt.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.prompt.post>[0]
            options?: Parameters<typeof client.api.prompt.post>[1]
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
    const mutationDefaults = getPostApiPromptMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiQueueQueryKey() {
  return ['api', '/api/queue'] as const
}

export function getApiQueueQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.get>>['error'], null>,
>(options?: Parameters<typeof client.api.queue.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiQueueQueryKey>
  >({
    queryKey: getApiQueueQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.queue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiQueue<
  TData = Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiQueueQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.queue.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiQueueQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiQueueMutationKey() {
  return ['api', '/api/queue', 'POST'] as const
}

export function getPostApiQueueMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.queue.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.queue.post>[0]
      options?: Parameters<typeof client.api.queue.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiQueueMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.queue.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.queue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.queue.post>[0]
            options?: Parameters<typeof client.api.queue.post>[1]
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
    const mutationDefaults = getPostApiQueueMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSettingsQueryKey() {
  return ['api', '/api/settings'] as const
}

export function getApiSettingsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(options?: Parameters<typeof client.api.settings.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSettingsQueryKey>
  >({
    queryKey: getApiSettingsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSettingsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.settings.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSettingsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiSettingsMutationKey() {
  return ['api', '/api/settings', 'POST'] as const
}

export function getPostApiSettingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.settings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.settings.post>[0]
      options?: Parameters<typeof client.api.settings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSettingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.settings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.settings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.settings.post>[0]
            options?: Parameters<typeof client.api.settings.post>[1]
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
    const mutationDefaults = getPostApiSettingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSettingsIdQueryKey(params: Parameters<typeof client.api.settings>[0]) {
  return ['api', '/api/settings/{id}', params] as const
}

export function getApiSettingsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.settings>[0],
  options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiSettingsIdQueryKey>
  >({
    queryKey: getApiSettingsIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .settings(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.settings>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiSettingsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSettingsIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostApiSettingsIdMutationKey() {
  return ['api', '/api/settings/{id}', 'POST'] as const
}

export function getPostApiSettingsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.settings>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.settings>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.settings>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiSettingsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.settings(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.settings>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.settings>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.settings>['post']>[1]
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
    const mutationDefaults = getPostApiSettingsIdMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiSystemStatsQueryKey() {
  return ['api', '/api/system_stats'] as const
}

export function getApiSystemStatsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system_stats.get>>['error'], null>,
>(options?: Parameters<typeof client.api.system_stats.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiSystemStatsQueryKey>
  >({
    queryKey: getApiSystemStatsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.system_stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiSystemStats<
  TData = Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system_stats.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiSystemStatsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system_stats.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiSystemStatsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTagsQueryKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function getApiTagsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tags.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTagsQueryKey>
  >({
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTagsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTagsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksQueryKey>
  >({
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiTasksTaskIdQueryKey(params: Parameters<typeof client.api.tasks>[0]) {
  return ['api', '/api/tasks/{task_id}', params] as const
}

export function getApiTasksTaskIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.api.tasks>[0],
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiTasksTaskIdQueryKey>
  >({
    queryKey: getApiTasksTaskIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .tasks(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.api.tasks>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiTasksTaskIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiTasksTaskIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostApiUploadImageMutationKey() {
  return ['api', '/api/upload/image', 'POST'] as const
}

export function getPostApiUploadImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.upload.image.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.upload.image.post>[0]
      options?: Parameters<typeof client.api.upload.image.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload.image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiUploadImage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.upload.image.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.api.upload.image.post>[0]
            options?: Parameters<typeof client.api.upload.image.post>[1]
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
    const mutationDefaults = getPostApiUploadImageMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiUploadMaskMutationKey() {
  return ['api', '/api/upload/mask', 'POST'] as const
}

export function getPostApiUploadMaskMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.mask.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.upload.mask.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.upload.mask.post>[0]
      options?: Parameters<typeof client.api.upload.mask.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUploadMaskMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.upload.mask.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiUploadMask<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.mask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.upload.mask.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.upload.mask.post>[0]
            options?: Parameters<typeof client.api.upload.mask.post>[1]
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
    const mutationDefaults = getPostApiUploadMaskMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiUserQueryKey() {
  return ['api', '/api/user'] as const
}

export function getApiUserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(options?: Parameters<typeof client.api.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserQueryKey>
  >({
    queryKey: getApiUserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUserdataQueryKey(options?: Parameters<typeof client.api.userdata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/userdata', keyArgs] as const
}

export function getApiUserdataQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.userdata.get>>['error'], null>,
>(options?: Parameters<typeof client.api.userdata.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserdataQueryKey>
  >({
    queryKey: getApiUserdataQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.userdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserdata<
  TData = Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.userdata.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserdataQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.userdata.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserdataQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiUserdataFileQueryKey(params: Parameters<typeof client.api.userdata>[0]) {
  return ['api', '/api/userdata/{file}', params] as const
}

export function getApiUserdataFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: Parameters<ReturnType<typeof client.api.userdata>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserdataFileQueryKey>
  >({
    queryKey: getApiUserdataFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .userdata(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserdataFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.userdata>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserdataFileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUserdataFileQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getPostApiUserdataFileMutationKey() {
  return ['api', '/api/userdata/{file}', 'POST'] as const
}

export function getPostApiUserdataFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.userdata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.userdata>['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.userdata>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserdataFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiUserdataFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.userdata>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.userdata>['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.userdata>['post']>[1]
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
    const mutationDefaults = getPostApiUserdataFileMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeleteApiUserdataFileMutationKey() {
  return ['api', '/api/userdata/{file}', 'DELETE'] as const
}

export function getDeleteApiUserdataFileMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.userdata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiUserdataFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiUserdataFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.userdata>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.userdata>['delete']>[1]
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
    const mutationDefaults = getDeleteApiUserdataFileMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiUserdataFileMoveDestMutationKey() {
  return ['api', '/api/userdata/{file}/move/{dest}', 'POST'] as const
}

export function getPostApiUserdataFileMoveDestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.api.userdata>[0],
  params2: Parameters<ReturnType<typeof client.api.userdata>['move']>[0],
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserdataFileMoveDestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).move(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiUserdataFileMoveDest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.userdata>[0],
  params2: () => Parameters<ReturnType<typeof client.api.userdata>['move']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']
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
    const mutationDefaults = getPostApiUserdataFileMoveDestMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiUserdataFilePublishQueryKey(
  params: Parameters<typeof client.api.userdata>[0],
) {
  return ['api', '/api/userdata/{file}/publish', params] as const
}

export function getApiUserdataFilePublishQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.userdata>[0],
  options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiUserdataFilePublishQueryKey>
  >({
    queryKey: getApiUserdataFilePublishQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .userdata(params)
        .publish.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiUserdataFilePublish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.userdata>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiUserdataFilePublishQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiUserdataFilePublishQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiUserdataFilePublishMutationKey() {
  return ['api', '/api/userdata/{file}/publish', 'POST'] as const
}

export function getPostApiUserdataFilePublishMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.userdata>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiUserdataFilePublishMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.userdata(params).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiUserdataFilePublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.userdata>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['post']>[1]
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
    const mutationDefaults = getPostApiUserdataFilePublishMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiUsersQueryKey() {
  return ['api', '/api/users'] as const
}

export function getApiUsersQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(options?: Parameters<typeof client.api.users.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiUsersQueryKey>
  >({
    queryKey: getApiUsersQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiUsersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiUsersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiVhsQueryvideoQueryKey(
  options: Parameters<typeof client.api.vhs.queryvideo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/vhs/queryvideo', keyArgs] as const
}

export function getApiVhsQueryvideoQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>['error'], null>,
>(options: Parameters<typeof client.api.vhs.queryvideo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiVhsQueryvideoQueryKey>
  >({
    queryKey: getApiVhsQueryvideoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.vhs.queryvideo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiVhsQueryvideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiVhsQueryvideoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.vhs.queryvideo.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiVhsQueryvideoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiViewQueryKey(options: Parameters<typeof client.api.view.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/view', keyArgs] as const
}

export function getApiViewQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.view.get>>['error'], null>,
>(options: Parameters<typeof client.api.view.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiViewQueryKey>
  >({
    queryKey: getApiViewQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.view.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiView<
  TData = Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.view.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiViewQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.view.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getApiViewQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiWorkflowTemplatesQueryKey() {
  return ['api', '/api/workflow_templates'] as const
}

export function getApiWorkflowTemplatesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflow_templates.get>>['error'], null>,
>(options?: Parameters<typeof client.api.workflow_templates.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.workflow_templates.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowTemplatesQueryKey>
  >({
    queryKey: getApiWorkflowTemplatesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.workflow_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiWorkflowTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflow_templates.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWorkflowTemplatesQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflow_templates.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiWorkflowTemplatesQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getApiWorkflowsQueryKey(options?: Parameters<typeof client.api.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/workflows', keyArgs] as const
}

export function getApiWorkflowsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.get>>['error'], null>,
>(options?: Parameters<typeof client.api.workflows.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsQueryKey>
  >({
    queryKey: getApiWorkflowsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createApiWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getApiWorkflowsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflows.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getApiWorkflowsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostApiWorkflowsMutationKey() {
  return ['api', '/api/workflows', 'POST'] as const
}

export function getPostApiWorkflowsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.api.workflows.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.api.workflows.post>[0]
      options?: Parameters<typeof client.api.workflows.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorkflowsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.workflows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.workflows.post>[0]
            options?: Parameters<typeof client.api.workflows.post>[1]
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
    const mutationDefaults = getPostApiWorkflowsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiWorkflowsWorkflowIdQueryKey(
  params: Parameters<typeof client.api.workflows>[0],
) {
  return ['api', '/api/workflows/{workflow_id}', params] as const
}

export function getApiWorkflowsWorkflowIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: Parameters<ReturnType<typeof client.api.workflows>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsWorkflowIdQueryKey>
  >({
    queryKey: getApiWorkflowsWorkflowIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .workflows(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.workflows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWorkflowsWorkflowIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWorkflowsWorkflowIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteApiWorkflowsWorkflowIdMutationKey() {
  return ['api', '/api/workflows/{workflow_id}', 'DELETE'] as const
}

export function getDeleteApiWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteApiWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteApiWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.api.workflows>['delete']>[1]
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
    const mutationDefaults = getDeleteApiWorkflowsWorkflowIdMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPatchApiWorkflowsWorkflowIdMutationKey() {
  return ['api', '/api/workflows/{workflow_id}', 'PATCH'] as const
}

export function getPatchApiWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.workflows>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchApiWorkflowsWorkflowIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchApiWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.workflows>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.api.workflows>['patch']>[1]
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
    const mutationDefaults = getPatchApiWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiWorkflowsWorkflowIdContentQueryKey(
  params: Parameters<typeof client.api.workflows>[0],
) {
  return ['api', '/api/workflows/{workflow_id}/content', params] as const
}

export function getApiWorkflowsWorkflowIdContentQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows>[0],
  options?: Parameters<ReturnType<typeof client.api.workflows>['content']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsWorkflowIdContentQueryKey>
  >({
    queryKey: getApiWorkflowsWorkflowIdContentQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api
        .workflows(params)
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWorkflowsWorkflowIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.workflows>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWorkflowsWorkflowIdContentQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['content']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWorkflowsWorkflowIdContentQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostApiWorkflowsWorkflowIdForkMutationKey() {
  return ['api', '/api/workflows/{workflow_id}/fork', 'POST'] as const
}

export function getPostApiWorkflowsWorkflowIdForkMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorkflowsWorkflowIdForkMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).fork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiWorkflowsWorkflowIdFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.workflows>['fork']['post']>[1]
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
    const mutationDefaults = getPostApiWorkflowsWorkflowIdForkMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostApiWorkflowsWorkflowIdVersionsMutationKey() {
  return ['api', '/api/workflows/{workflow_id}/versions', 'POST'] as const
}

export function getPostApiWorkflowsWorkflowIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.api.workflows>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[0]
      options?: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApiWorkflowsWorkflowIdVersionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.api.workflows(params).versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostApiWorkflowsWorkflowIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.api.workflows>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.api.workflows>['versions']['post']>[1]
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
    const mutationDefaults = getPostApiWorkflowsWorkflowIdVersionsMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getApiWorkflowsPublishedShareIdQueryKey(
  params: Parameters<typeof client.api.workflows.published>[0],
) {
  return ['api', '/api/workflows/published/{share_id}', params] as const
}

export function getApiWorkflowsPublishedShareIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.workflows.published>[0],
  options?: Parameters<ReturnType<typeof client.api.workflows.published>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiWorkflowsPublishedShareIdQueryKey>
  >({
    queryKey: getApiWorkflowsPublishedShareIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.workflows
        .published(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createApiWorkflowsPublishedShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.api.workflows.published>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getApiWorkflowsPublishedShareIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows.published>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getApiWorkflowsPublishedShareIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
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
    queryKey: getHealthQueryKey(),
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

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInternalFolderPathsQueryKey() {
  return ['internal', '/internal/folder_paths'] as const
}

export function getInternalFolderPathsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.folder_paths.get>>['error'], null>,
>(options?: Parameters<typeof client.internal.folder_paths.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.internal.folder_paths.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInternalFolderPathsQueryKey>
  >({
    queryKey: getInternalFolderPathsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal.folder_paths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInternalFolderPaths<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.folder_paths.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInternalFolderPathsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.folder_paths.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInternalFolderPathsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInternalLogsQueryKey() {
  return ['internal', '/internal/logs'] as const
}

export function getInternalLogsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.get>>['error'], null>,
>(options?: Parameters<typeof client.internal.logs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInternalLogsQueryKey>
  >({
    queryKey: getInternalLogsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInternalLogs<
  TData = Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInternalLogsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInternalLogsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getInternalLogsRawQueryKey() {
  return ['internal', '/internal/logs/raw'] as const
}

export function getInternalLogsRawQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.raw.get>>['error'], null>,
>(options?: Parameters<typeof client.internal.logs.raw.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.internal.logs.raw.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInternalLogsRawQueryKey>
  >({
    queryKey: getInternalLogsRawQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.internal.logs.raw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInternalLogsRaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.raw.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getInternalLogsRawQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.raw.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInternalLogsRawQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPatchInternalLogsSubscribeMutationKey() {
  return ['internal', '/internal/logs/subscribe', 'PATCH'] as const
}

export function getPatchInternalLogsSubscribeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.internal.logs.subscribe.patch>[0]
      options?: Parameters<typeof client.internal.logs.subscribe.patch>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchInternalLogsSubscribeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.internal.logs.subscribe.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchInternalLogsSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.internal.logs.subscribe.patch>[0]
            options?: Parameters<typeof client.internal.logs.subscribe.patch>[1]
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
    const mutationDefaults = getPatchInternalLogsSubscribeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
