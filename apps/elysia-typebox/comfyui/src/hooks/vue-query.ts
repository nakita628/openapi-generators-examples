import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getApiAssetsQueryOptions(options?: Parameters<typeof client.api.assets.get>[0]) {
  return {
    queryKey: getApiAssetsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.assets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAssets<
  TData = Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.assets.get>>, { error: null }>['data'],
          ReturnType<typeof getApiAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAssetsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.assets.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiAssets<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.assets.post>[0]
            options?: Parameters<typeof client.api.assets.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
) {
  return ['api', '/api/assets/{id}', toValue(params)] as const
}

export function getApiAssetsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAssetsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .assets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAssetsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAssetsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAssetsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .assets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutApiAssetsIdMutationKey() {
  return ['api', '/api/assets/{id}', 'PUT'] as const
}

export function getPutApiAssetsIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>) {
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
      const { data, error } = await client.api.assets(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutApiAssetsId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.assets>['put']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutApiAssetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>) {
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
      const { data, error } = await client.api.assets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAssetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAssetsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets/{id}/content', toValue(params), keyArgs] as const
}

export function getApiAssetsIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiAssetsIdContentQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .assets(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiAssetsIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAssetsIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiAssetsIdContentQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .assets(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>) {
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
      const { data, error } = await client.api.assets(toValue(params)).tags.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiAssetsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsIdTagsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>) {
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
      const { data, error } = await client.api.assets(toValue(params)).tags.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiAssetsIdTags<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets>['tags']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiAssetsIdTagsMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAssetsFromHash<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.assets)['from-hash']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsFromHashMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadApiAssetsHashHashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets.hash>[0]>,
) {
  return ['api', '/api/assets/hash/{hash}', toValue(params)] as const
}

export function getHeadApiAssetsHashHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets.hash>[0]>,
  options?: Parameters<ReturnType<typeof client.api.assets.hash>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadApiAssetsHashHashQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.assets
        .hash(toValue(params))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadApiAssetsHashHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.assets.hash>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.assets.hash>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadApiAssetsHashHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.assets.hash>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadApiAssetsHashHashQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.assets
          .hash(toValue(params))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiAssetsPrune<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.prune.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsPruneMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAssetsSeed<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.assets.seed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.assets.seed.post>[0]
            options?: Parameters<typeof client.api.assets.seed.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsSeedMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiAssetsSeedCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiAssetsSeedCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiAssetsSeedStatusQueryKey() {
  return ['api', '/api/assets/seed/status'] as const
}

export function getApiAssetsSeedStatusQueryOptions(
  options?: Parameters<typeof client.api.assets.seed.status.get>[0],
) {
  return {
    queryKey: getApiAssetsSeedStatusQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.assets.seed.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAssetsSeedStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.seed.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.assets.seed.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAssetsSeedStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.seed.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAssetsSeedStatusQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.assets.seed.status.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiAssetsTagsRefineQueryKey(
  options?: Parameters<typeof client.api.assets.tags.refine.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/assets/tags/refine', keyArgs] as const
}

export function getApiAssetsTagsRefineQueryOptions(
  options?: Parameters<typeof client.api.assets.tags.refine.get>[0],
) {
  return {
    queryKey: getApiAssetsTagsRefineQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.assets.tags.refine.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiAssetsTagsRefine<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.assets.tags.refine.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiAssetsTagsRefineQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.assets.tags.refine.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiAssetsTagsRefineQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.assets.tags.refine.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiBillingChurnkeyAuthQueryKey() {
  return ['api', '/api/billing/churnkey/auth'] as const
}

export function getApiBillingChurnkeyAuthQueryOptions(
  options?: Parameters<typeof client.api.billing.churnkey.auth.get>[0],
) {
  return {
    queryKey: getApiBillingChurnkeyAuthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.billing.churnkey.auth.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiBillingChurnkeyAuth<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.billing.churnkey.auth.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiBillingChurnkeyAuthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.billing.churnkey.auth.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiBillingChurnkeyAuthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.billing.churnkey.auth.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiDefaultWorkflowQueryKey() {
  return ['api', '/api/default_workflow'] as const
}

export function getApiDefaultWorkflowQueryOptions(
  options?: Parameters<typeof client.api.default_workflow.get>[0],
) {
  return {
    queryKey: getApiDefaultWorkflowQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.default_workflow.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDefaultWorkflow<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.default_workflow.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.default_workflow.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.default_workflow.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.default_workflow.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDefaultWorkflowQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.default_workflow.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDefaultWorkflowQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.default_workflow.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiDeployBundle<
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.bundle.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiDeployBundleMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiDeploySummaryQueryKey() {
  return ['api', '/api/deploy/summary'] as const
}

export function getApiDeploySummaryQueryOptions(
  options?: Parameters<typeof client.api.deploy.summary.get>[0],
) {
  return {
    queryKey: getApiDeploySummaryQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.deploy.summary.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiDeploySummary<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.deploy.summary.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.deploy.summary.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiDeploySummaryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.deploy.summary.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiDeploySummaryQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.deploy.summary.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiEmbeddingsQueryKey() {
  return ['api', '/api/embeddings'] as const
}

export function getApiEmbeddingsQueryOptions(
  options?: Parameters<typeof client.api.embeddings.get>[0],
) {
  return {
    queryKey: getApiEmbeddingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.embeddings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiEmbeddings<
  TData = Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.embeddings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.embeddings.get>>, { error: null }>['data'],
          ReturnType<typeof getApiEmbeddingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.embeddings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiEmbeddingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.embeddings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiExperimentModelsQueryKey() {
  return ['api', '/api/experiment/models'] as const
}

export function getApiExperimentModelsQueryOptions(
  options?: Parameters<typeof client.api.experiment.models.get>[0],
) {
  return {
    queryKey: getApiExperimentModelsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.experiment.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiExperimentModels<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.experiment.models.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.experiment.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.experiment.models.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.experiment.models.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExperimentModelsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.experiment.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiExperimentModelsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.experiment.models.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiExperimentModelsFolderQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.experiment.models>[0]>,
) {
  return ['api', '/api/experiment/models/{folder}', toValue(params)] as const
}

export function getApiExperimentModelsFolderQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.experiment.models>[0]>,
  options?: Parameters<ReturnType<typeof client.api.experiment.models>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiExperimentModelsFolderQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.experiment
        .models(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiExperimentModelsFolder<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.experiment.models>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.experiment.models>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiExperimentModelsFolderQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.experiment.models>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiExperimentModelsFolderQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.experiment
          .models(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiExtensionsQueryKey() {
  return ['api', '/api/extensions'] as const
}

export function getApiExtensionsQueryOptions(
  options?: Parameters<typeof client.api.extensions.get>[0],
) {
  return {
    queryKey: getApiExtensionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.extensions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiExtensions<
  TData = Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.extensions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.extensions.get>>, { error: null }>['data'],
          ReturnType<typeof getApiExtensionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.extensions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiExtensionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.extensions.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiFeaturesQueryKey() {
  return ['api', '/api/features'] as const
}

export function getApiFeaturesQueryOptions(
  options?: Parameters<typeof client.api.features.get>[0],
) {
  return {
    queryKey: getApiFeaturesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.features.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFeatures<
  TData = Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.features.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.features.get>>, { error: null }>['data'],
          ReturnType<typeof getApiFeaturesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.features.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFeaturesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.features.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiFeedback<
  TError = Exclude<Awaited<ReturnType<typeof client.api.feedback.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.feedback.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.feedback.post>[0]
            options?: Parameters<typeof client.api.feedback.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFeedbackMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiFilesMaskLayersQueryKey(
  options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/files/mask-layers', keyArgs] as const
}

export function getApiFilesMaskLayersQueryOptions(
  options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0],
) {
  return {
    queryKey: getApiFilesMaskLayersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.files['mask-layers'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiFilesMaskLayers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.api.files)['mask-layers']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiFilesMaskLayersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.api.files)['mask-layers']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiFilesMaskLayersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.files['mask-layers'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiFree<
  TError = Exclude<Awaited<ReturnType<typeof client.api.free.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.free.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.free.post>[0]
            options?: Parameters<typeof client.api.free.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiFreeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiGlobalSubgraphsQueryKey() {
  return ['api', '/api/global_subgraphs'] as const
}

export function getApiGlobalSubgraphsQueryOptions(
  options?: Parameters<typeof client.api.global_subgraphs.get>[0],
) {
  return {
    queryKey: getApiGlobalSubgraphsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.global_subgraphs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiGlobalSubgraphs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.global_subgraphs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.global_subgraphs.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGlobalSubgraphsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.global_subgraphs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiGlobalSubgraphsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.global_subgraphs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiGlobalSubgraphsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.global_subgraphs>[0]>,
) {
  return ['api', '/api/global_subgraphs/{id}', toValue(params)] as const
}

export function getApiGlobalSubgraphsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.global_subgraphs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.global_subgraphs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiGlobalSubgraphsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .global_subgraphs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiGlobalSubgraphsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.global_subgraphs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.global_subgraphs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiGlobalSubgraphsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.global_subgraphs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiGlobalSubgraphsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .global_subgraphs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiHistory<
  TError = Exclude<Awaited<ReturnType<typeof client.api.history.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.history.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.history.post>[0]
            options?: Parameters<typeof client.api.history.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiHistoryMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiHistoryV2QueryKey(options?: Parameters<typeof client.api.history_v2.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/history_v2', keyArgs] as const
}

export function getApiHistoryV2QueryOptions(
  options?: Parameters<typeof client.api.history_v2.get>[0],
) {
  return {
    queryKey: getApiHistoryV2QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.history_v2.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiHistoryV2<
  TData = Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.history_v2.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.history_v2.get>>, { error: null }>['data'],
          ReturnType<typeof getApiHistoryV2QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.history_v2.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiHistoryV2QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.history_v2.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiHistoryV2PromptIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.history_v2>[0]>,
) {
  return ['api', '/api/history_v2/{prompt_id}', toValue(params)] as const
}

export function getApiHistoryV2PromptIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.history_v2>[0]>,
  options?: Parameters<ReturnType<typeof client.api.history_v2>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiHistoryV2PromptIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .history_v2(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiHistoryV2PromptId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.history_v2>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.history_v2>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiHistoryV2PromptIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.history_v2>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiHistoryV2PromptIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .history_v2(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiI18nQueryKey() {
  return ['api', '/api/i18n'] as const
}

export function getApiI18nQueryOptions(options?: Parameters<typeof client.api.i18n.get>[0]) {
  return {
    queryKey: getApiI18nQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.i18n.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiI18n<
  TData = Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.i18n.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.i18n.get>>, { error: null }>['data'],
          ReturnType<typeof getApiI18nQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.i18n.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiI18nQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.i18n.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiInterrupt<
  TError = Exclude<Awaited<ReturnType<typeof client.api.interrupt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.interrupt.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.api.interrupt.post>[0]
            options?: Parameters<typeof client.api.interrupt.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiInterruptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiJobJobIdStatusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.job>[0]>,
) {
  return ['api', '/api/job/{job_id}/status', toValue(params)] as const
}

export function getApiJobJobIdStatusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.job>[0]>,
  options?: Parameters<ReturnType<typeof client.api.job>['status']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobJobIdStatusQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .job(toValue(params))
        .status.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobJobIdStatus<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.job>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.job>['status']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobJobIdStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.job>['status']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobJobIdStatusQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .job(toValue(params))
          .status.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiJobsQueryKey(options?: Parameters<typeof client.api.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs', keyArgs] as const
}

export function getApiJobsQueryOptions(options?: Parameters<typeof client.api.jobs.get>[0]) {
  return {
    queryKey: getApiJobsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.jobs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobs<
  TData = Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.jobs.get>>, { error: null }>['data'],
          ReturnType<typeof getApiJobsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.jobs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiJobsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.jobs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiJobsJobIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{job_id}', toValue(params), keyArgs] as const
}

export function getApiJobsJobIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsJobIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsJobId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsJobIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsJobIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiJobsJobIdAssetsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/jobs/{job_id}/assets', toValue(params), keyArgs] as const
}

export function getApiJobsJobIdAssetsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiJobsJobIdAssetsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .jobs(toValue(params))
        .assets.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiJobsJobIdAssets<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.jobs>['assets']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiJobsJobIdAssetsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.jobs>['assets']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiJobsJobIdAssetsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .jobs(toValue(params))
          .assets.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>) {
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
      const { data, error } = await client.api.jobs(toValue(params)).cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiJobsJobIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.jobs>['cancel']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.jobs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsJobIdCancelMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiJobsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.jobs.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.jobs.cancel.post>[0]
            options?: Parameters<typeof client.api.jobs.cancel.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiJobsCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiNodeReplacementsQueryKey() {
  return ['api', '/api/node_replacements'] as const
}

export function getApiNodeReplacementsQueryOptions(
  options?: Parameters<typeof client.api.node_replacements.get>[0],
) {
  return {
    queryKey: getApiNodeReplacementsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.node_replacements.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiNodeReplacements<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.node_replacements.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.node_replacements.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.node_replacements.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.node_replacements.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiNodeReplacementsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.node_replacements.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiNodeReplacementsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.node_replacements.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiObjectInfoQueryKey() {
  return ['api', '/api/object_info'] as const
}

export function getApiObjectInfoQueryOptions(
  options?: Parameters<typeof client.api.object_info.get>[0],
) {
  return {
    queryKey: getApiObjectInfoQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.object_info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiObjectInfo<
  TData = Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.object_info.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.object_info.get>>, { error: null }>['data'],
          ReturnType<typeof getApiObjectInfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.object_info.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiObjectInfoQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.object_info.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiPromptQueryKey() {
  return ['api', '/api/prompt'] as const
}

export function getApiPromptQueryOptions(options?: Parameters<typeof client.api.prompt.get>[0]) {
  return {
    queryKey: getApiPromptQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.prompt.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiPrompt<
  TData = Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.prompt.get>>, { error: null }>['data'],
          ReturnType<typeof getApiPromptQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.prompt.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiPromptQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.prompt.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiPrompt<
  TError = Exclude<Awaited<ReturnType<typeof client.api.prompt.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.prompt.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.prompt.post>[0]
            options?: Parameters<typeof client.api.prompt.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiPromptMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiQueueQueryKey() {
  return ['api', '/api/queue'] as const
}

export function getApiQueueQueryOptions(options?: Parameters<typeof client.api.queue.get>[0]) {
  return {
    queryKey: getApiQueueQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.queue.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiQueue<
  TData = Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.queue.get>>, { error: null }>['data'],
          ReturnType<typeof getApiQueueQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.queue.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiQueueQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.queue.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiQueue<
  TError = Exclude<Awaited<ReturnType<typeof client.api.queue.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.queue.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.queue.post>[0]
            options?: Parameters<typeof client.api.queue.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiQueueMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSettingsQueryKey() {
  return ['api', '/api/settings'] as const
}

export function getApiSettingsQueryOptions(
  options?: Parameters<typeof client.api.settings.get>[0],
) {
  return {
    queryKey: getApiSettingsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.settings.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSettings<
  TData = Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.settings.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSettingsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.settings.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSettingsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.settings.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiSettings<
  TError = Exclude<Awaited<ReturnType<typeof client.api.settings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.settings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.settings.post>[0]
            options?: Parameters<typeof client.api.settings.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSettingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSettingsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.settings>[0]>,
) {
  return ['api', '/api/settings/{id}', toValue(params)] as const
}

export function getApiSettingsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.settings>[0]>,
  options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiSettingsIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .settings(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiSettingsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.settings>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.settings>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiSettingsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.settings>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiSettingsIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .settings(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.settings>[0]>) {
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
      const { data, error } = await client.api.settings(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiSettingsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.settings>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.settings>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiSettingsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiSystemStatsQueryKey() {
  return ['api', '/api/system_stats'] as const
}

export function getApiSystemStatsQueryOptions(
  options?: Parameters<typeof client.api.system_stats.get>[0],
) {
  return {
    queryKey: getApiSystemStatsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.system_stats.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiSystemStats<
  TData = Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.system_stats.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.system_stats.get>>, { error: null }>['data'],
          ReturnType<typeof getApiSystemStatsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.system_stats.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiSystemStatsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.system_stats.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTagsQueryKey(options?: Parameters<typeof client.api.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tags', keyArgs] as const
}

export function getApiTagsQueryOptions(options?: Parameters<typeof client.api.tags.get>[0]) {
  return {
    queryKey: getApiTagsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tags.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTags<
  TData = Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tags.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tags.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTagsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tags.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTagsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tags.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTasksQueryKey(options?: Parameters<typeof client.api.tasks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/tasks', keyArgs] as const
}

export function getApiTasksQueryOptions(options?: Parameters<typeof client.api.tasks.get>[0]) {
  return {
    queryKey: getApiTasksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.tasks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasks<
  TData = Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.tasks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.tasks.get>>, { error: null }>['data'],
          ReturnType<typeof getApiTasksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.tasks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiTasksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.tasks.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiTasksTaskIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
) {
  return ['api', '/api/tasks/{task_id}', toValue(params)] as const
}

export function getApiTasksTaskIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiTasksTaskIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .tasks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiTasksTaskId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.tasks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.tasks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiTasksTaskIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.tasks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiTasksTaskIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .tasks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiUploadImage<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.image.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUploadImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function usePostApiUploadMask<
  TError = Exclude<Awaited<ReturnType<typeof client.api.upload.mask.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.upload.mask.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.upload.mask.post>[0]
            options?: Parameters<typeof client.api.upload.mask.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUploadMaskMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiUserQueryKey() {
  return ['api', '/api/user'] as const
}

export function getApiUserQueryOptions(options?: Parameters<typeof client.api.user.get>[0]) {
  return {
    queryKey: getApiUserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUser<
  TData = Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.user.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.user.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserdataQueryKey(options?: Parameters<typeof client.api.userdata.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/userdata', keyArgs] as const
}

export function getApiUserdataQueryOptions(
  options?: Parameters<typeof client.api.userdata.get>[0],
) {
  return {
    queryKey: getApiUserdataQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.userdata.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserdata<
  TData = Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.userdata.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.userdata.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUserdataQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.userdata.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUserdataQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.userdata.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiUserdataFileQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
) {
  return ['api', '/api/userdata/{file}', toValue(params)] as const
}

export function getApiUserdataFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  options?: Parameters<ReturnType<typeof client.api.userdata>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserdataFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .userdata(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserdataFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserdataFileQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserdataFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .userdata(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>) {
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
      const { data, error } = await client.api.userdata(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserdataFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserdataFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>) {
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
      const { data, error } = await client.api.userdata(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiUserdataFile<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiUserdataFileMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.userdata>['move']>[0]>,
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
      const { data, error } = await client.api
        .userdata(toValue(params))
        .move(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserdataFileMoveDest<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.api.userdata>['move']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.api.userdata>['move']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserdataFileMoveDestMutationOptions<TError, TOnMutateResult>(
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

export function getApiUserdataFilePublishQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
) {
  return ['api', '/api/userdata/{file}/publish', toValue(params)] as const
}

export function getApiUserdataFilePublishQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiUserdataFilePublishQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .userdata(toValue(params))
        .publish.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiUserdataFilePublish<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiUserdataFilePublishQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.userdata>['publish']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiUserdataFilePublishQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .userdata(toValue(params))
          .publish.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>) {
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
      const { data, error } = await client.api.userdata(toValue(params)).publish.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiUserdataFilePublish<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.userdata>['publish']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.userdata>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiUserdataFilePublishMutationOptions<TError, TOnMutateResult>(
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

export function getApiUsersQueryKey() {
  return ['api', '/api/users'] as const
}

export function getApiUsersQueryOptions(options?: Parameters<typeof client.api.users.get>[0]) {
  return {
    queryKey: getApiUsersQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.users.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiUsers<
  TData = Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.users.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.users.get>>, { error: null }>['data'],
          ReturnType<typeof getApiUsersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.users.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiUsersQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.users.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiVhsQueryvideoQueryKey(
  options: Parameters<typeof client.api.vhs.queryvideo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/vhs/queryvideo', keyArgs] as const
}

export function getApiVhsQueryvideoQueryOptions(
  options: Parameters<typeof client.api.vhs.queryvideo.get>[0],
) {
  return {
    queryKey: getApiVhsQueryvideoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.vhs.queryvideo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiVhsQueryvideo<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.vhs.queryvideo.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiVhsQueryvideoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.vhs.queryvideo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiVhsQueryvideoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.vhs.queryvideo.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiViewQueryKey(options: Parameters<typeof client.api.view.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/view', keyArgs] as const
}

export function getApiViewQueryOptions(options: Parameters<typeof client.api.view.get>[0]) {
  return {
    queryKey: getApiViewQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.view.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiView<
  TData = Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.view.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.view.get>>, { error: null }>['data'],
          ReturnType<typeof getApiViewQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.api.view.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiViewQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.view.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiWorkflowTemplatesQueryKey() {
  return ['api', '/api/workflow_templates'] as const
}

export function getApiWorkflowTemplatesQueryOptions(
  options?: Parameters<typeof client.api.workflow_templates.get>[0],
) {
  return {
    queryKey: getApiWorkflowTemplatesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.workflow_templates.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiWorkflowTemplates<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflow_templates.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.api.workflow_templates.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWorkflowTemplatesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflow_templates.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiWorkflowTemplatesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.workflow_templates.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getApiWorkflowsQueryKey(options?: Parameters<typeof client.api.workflows.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/workflows', keyArgs] as const
}

export function getApiWorkflowsQueryOptions(
  options?: Parameters<typeof client.api.workflows.get>[0],
) {
  return {
    queryKey: getApiWorkflowsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.workflows.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useApiWorkflows<
  TData = Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.api.workflows.get>>, { error: null }>['data'],
          ReturnType<typeof getApiWorkflowsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.workflows.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getApiWorkflowsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.workflows.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePostApiWorkflows<
  TError = Exclude<Awaited<ReturnType<typeof client.api.workflows.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.api.workflows.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.api.workflows.post>[0]
            options?: Parameters<typeof client.api.workflows.post>[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorkflowsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getApiWorkflowsWorkflowIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
) {
  return ['api', '/api/workflows/{workflow_id}', toValue(params)] as const
}

export function getApiWorkflowsWorkflowIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.api.workflows>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWorkflowsWorkflowIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .workflows(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWorkflowsWorkflowId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWorkflowsWorkflowIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWorkflowsWorkflowIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .workflows(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>) {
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
      const { data, error } = await client.api.workflows(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteApiWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteApiWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchApiWorkflowsWorkflowIdMutationKey() {
  return ['api', '/api/workflows/{workflow_id}', 'PATCH'] as const
}

export function getPatchApiWorkflowsWorkflowIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>) {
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
      const { data, error } = await client.api.workflows(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchApiWorkflowsWorkflowId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchApiWorkflowsWorkflowIdMutationOptions<TError, TOnMutateResult>(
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

export function getApiWorkflowsWorkflowIdContentQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
) {
  return ['api', '/api/workflows/{workflow_id}/content', toValue(params)] as const
}

export function getApiWorkflowsWorkflowIdContentQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: Parameters<ReturnType<typeof client.api.workflows>['content']['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWorkflowsWorkflowIdContentQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api
        .workflows(toValue(params))
        .content.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWorkflowsWorkflowIdContent<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows>['content']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWorkflowsWorkflowIdContentQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows>['content']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWorkflowsWorkflowIdContentQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api
          .workflows(toValue(params))
          .content.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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
>(params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>) {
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
      const { data, error } = await client.api.workflows(toValue(params)).fork.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorkflowsWorkflowIdFork<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['fork']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorkflowsWorkflowIdForkMutationOptions<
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

export function getPostApiWorkflowsWorkflowIdVersionsMutationKey() {
  return ['api', '/api/workflows/{workflow_id}/versions', 'POST'] as const
}

export function getPostApiWorkflowsWorkflowIdVersionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>) {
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
      const { data, error } = await client.api
        .workflows(toValue(params))
        .versions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApiWorkflowsWorkflowIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows>['versions']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostApiWorkflowsWorkflowIdVersionsMutationOptions<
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

export function getApiWorkflowsPublishedShareIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows.published>[0]>,
) {
  return ['api', '/api/workflows/published/{share_id}', toValue(params)] as const
}

export function getApiWorkflowsPublishedShareIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows.published>[0]>,
  options?: Parameters<ReturnType<typeof client.api.workflows.published>['get']>[0],
) {
  return {
    queryKey: computed(() => getApiWorkflowsPublishedShareIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.api.workflows
        .published(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useApiWorkflowsPublishedShareId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.api.workflows.published>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.api.workflows.published>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getApiWorkflowsPublishedShareIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.workflows.published>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getApiWorkflowsPublishedShareIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.api.workflows
          .published(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions(options?: Parameters<typeof client.health.get>[0]) {
  return {
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          ReturnType<typeof getHealthQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getHealthQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.health.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternalFolderPathsQueryKey() {
  return ['internal', '/internal/folder_paths'] as const
}

export function getInternalFolderPathsQueryOptions(
  options?: Parameters<typeof client.internal.folder_paths.get>[0],
) {
  return {
    queryKey: getInternalFolderPathsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal.folder_paths.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInternalFolderPaths<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.folder_paths.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.internal.folder_paths.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternalFolderPathsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.folder_paths.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInternalFolderPathsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal.folder_paths.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternalLogsQueryKey() {
  return ['internal', '/internal/logs'] as const
}

export function getInternalLogsQueryOptions(
  options?: Parameters<typeof client.internal.logs.get>[0],
) {
  return {
    queryKey: getInternalLogsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal.logs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInternalLogs<
  TData = Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.internal.logs.get>>, { error: null }>['data'],
          ReturnType<typeof getInternalLogsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInternalLogsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal.logs.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternalLogsRawQueryKey() {
  return ['internal', '/internal/logs/raw'] as const
}

export function getInternalLogsRawQueryOptions(
  options?: Parameters<typeof client.internal.logs.raw.get>[0],
) {
  return {
    queryKey: getInternalLogsRawQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.internal.logs.raw.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useInternalLogsRaw<
  TData = Extract<
    Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.raw.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.internal.logs.raw.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternalLogsRawQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.internal.logs.raw.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getInternalLogsRawQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.internal.logs.raw.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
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

export function usePatchInternalLogsSubscribe<
  TError = Exclude<Awaited<ReturnType<typeof client.internal.logs.subscribe.patch>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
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
        >,
        { mutationFn?: unknown }
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchInternalLogsSubscribeMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
