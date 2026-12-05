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

export function getCollectionsKey() {
  return ['collections'] as const
}

export function getConformanceKey() {
  return ['conformance'] as const
}

export function getIndexQueryKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
}

export function getIndexQueryOptions(options?: Parameters<typeof client.get>[0]) {
  return {
    queryKey: getIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          ReturnType<typeof getIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.get({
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

export function getConformanceQueryKey() {
  return ['conformance', '/conformance'] as const
}

export function getConformanceQueryOptions(options?: Parameters<typeof client.conformance.get>[0]) {
  return {
    queryKey: getConformanceQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.conformance.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useConformance<
  TData = Extract<Awaited<ReturnType<typeof client.conformance.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.conformance.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.conformance.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.conformance.get>>, { error: null }>['data'],
          ReturnType<typeof getConformanceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.conformance.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getConformanceQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.conformance.get({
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

export function getCollectionsQueryKey(options?: Parameters<typeof client.collections.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections', keyArgs] as const
}

export function getCollectionsQueryOptions(options?: Parameters<typeof client.collections.get>[0]) {
  return {
    queryKey: getCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCollections<
  TData = Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.collections.get>>, { error: null }>['data'],
          ReturnType<typeof getCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.collections.get({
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

export function getCollectionsCollectionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collectionId}', toValue(params)] as const
}

export function getCollectionsCollectionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdPositionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['position']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/position', toValue(params), keyArgs] as const
}

export function getCollectionsCollectionIdPositionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['position']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdPositionQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .position.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdPosition<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['position']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdPositionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['position']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdPositionQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .position.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdPositionMutationKey() {
  return ['collections', '/collections/{collectionId}/position', 'POST'] as const
}

export function getPostCollectionsCollectionIdPositionMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['position']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['position']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).position.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdPosition<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['position']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['position']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['position']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdPositionMutationOptions<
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

export function getCollectionsCollectionIdRadiusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['radius']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/radius', toValue(params), keyArgs] as const
}

export function getCollectionsCollectionIdRadiusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['radius']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdRadiusQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .radius.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdRadius<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdRadiusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['radius']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdRadiusQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .radius.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdRadiusMutationKey() {
  return ['collections', '/collections/{collectionId}/radius', 'POST'] as const
}

export function getPostCollectionsCollectionIdRadiusMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['radius']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['radius']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).radius.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdRadius<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['radius']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['radius']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['radius']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdRadiusMutationOptions<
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

export function getCollectionsCollectionIdAreaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['area']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/area', toValue(params), keyArgs] as const
}

export function getCollectionsCollectionIdAreaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['area']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdAreaQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .area.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdArea<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['area']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdAreaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['area']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdAreaQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .area.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdAreaMutationKey() {
  return ['collections', '/collections/{collectionId}/area', 'POST'] as const
}

export function getPostCollectionsCollectionIdAreaMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['area']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['area']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdAreaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).area.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdArea<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['area']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['area']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['area']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdAreaMutationOptions<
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

export function getCollectionsCollectionIdCubeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['cube']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/cube', toValue(params), keyArgs] as const
}

export function getCollectionsCollectionIdCubeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['cube']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdCubeQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .cube.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdCube<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdCubeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['cube']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdCubeQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .cube.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdCubeMutationKey() {
  return ['collections', '/collections/{collectionId}/cube', 'POST'] as const
}

export function getPostCollectionsCollectionIdCubeMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['cube']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['cube']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCubeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).cube.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdCube<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['cube']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['cube']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['cube']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdCubeMutationOptions<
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

export function getCollectionsCollectionIdTrajectoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collectionId}/trajectory', toValue(params)] as const
}

export function getCollectionsCollectionIdTrajectoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['trajectory']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdTrajectoryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .trajectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdTrajectory<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdTrajectoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['trajectory']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdTrajectoryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .trajectory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdTrajectoryMutationKey() {
  return ['collections', '/collections/{collectionId}/trajectory', 'POST'] as const
}

export function getPostCollectionsCollectionIdTrajectoryMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdTrajectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .trajectory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdTrajectory<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['trajectory']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['trajectory']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdTrajectoryMutationOptions<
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

export function getCollectionsCollectionIdCorridorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['corridor']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['collections', '/collections/{collectionId}/corridor', toValue(params), keyArgs] as const
}

export function getCollectionsCollectionIdCorridorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: Parameters<ReturnType<typeof client.collections>['corridor']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdCorridorQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .corridor.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdCorridor<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdCorridorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.collections>['corridor']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdCorridorQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .corridor.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdCorridorMutationKey() {
  return ['collections', '/collections/{collectionId}/corridor', 'POST'] as const
}

export function getPostCollectionsCollectionIdCorridorMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdCorridorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).corridor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdCorridor<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['corridor']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['corridor']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdCorridorMutationOptions<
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

export function getCollectionsCollectionIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collectionId}/items', toValue(params)] as const
}

export function getCollectionsCollectionIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdItemsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdItemsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdItemsMutationKey() {
  return ['collections', '/collections/{collectionId}/items', 'POST'] as const
}

export function getPostCollectionsCollectionIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.collections(toValue(params)).items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['items']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdItemsMutationOptions<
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

export function getCollectionsCollectionIdItemsItemIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['items']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/items/{itemId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdItemsItemIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['items']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdItemsItemIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdItemsItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['items']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdItemsItemIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdItemsItemIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdItemsItemIdMutationKey() {
  return ['collections', '/collections/{collectionId}/items/{itemId}', 'POST'] as const
}

export function getPostCollectionsCollectionIdItemsItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['items']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdItemsItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .items(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdItemsItemId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['items']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['items']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.collections>['items']>['post']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['items']>['post']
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
  const mutationDefaults = getPostCollectionsCollectionIdItemsItemIdMutationOptions<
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

export function getCollectionsCollectionIdInstancesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collectionId}/instances', toValue(params)] as const
}

export function getCollectionsCollectionIdInstancesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['instances']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdInstancesQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstances<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['instances']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['instances']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdInstancesQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/position',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdPositionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .position.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdPosition<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['position']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdPositionQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .position.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/position',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .position.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdPosition<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['position']['post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdPositionMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/radius',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdRadiusQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .radius.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdRadius<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdRadiusQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .radius.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/radius',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .radius.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdRadius<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['radius']['post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdRadiusMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/area',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdAreaQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .area.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdArea<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['area']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdAreaQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .area.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationKey() {
  return ['collections', '/collections/{collectionId}/instances/{instanceId}/area', 'POST'] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .area.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdArea<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['area']['post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdAreaMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/cube',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCubeQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .cube.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdCube<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdCubeQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .cube.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationKey() {
  return ['collections', '/collections/{collectionId}/instances/{instanceId}/cube', 'POST'] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .cube.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdCube<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['cube']['post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdCubeMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/trajectory',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .trajectory.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdTrajectory<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdTrajectoryQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .trajectory.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/trajectory',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .trajectory.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdTrajectory<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['trajectory']['post']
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
  const mutationDefaults =
    getPostCollectionsCollectionIdInstancesInstanceIdTrajectoryMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/corridor',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdCorridorQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .corridor.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdCorridor<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdCorridorQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .corridor.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/corridor',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .corridor.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdCorridor<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['corridor']['post']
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
  const mutationDefaults = getPostCollectionsCollectionIdInstancesInstanceIdCorridorMutationOptions<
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

export function getCollectionsCollectionIdLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
) {
  return ['collections', '/collections/{collectionId}/locations', toValue(params)] as const
}

export function getCollectionsCollectionIdLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.collections>['locations']['get']>[0],
) {
  return {
    queryKey: computed(() => getCollectionsCollectionIdLocationsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdLocations<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.collections>['locations']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCollectionsCollectionIdLocationsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdLocationsMutationKey() {
  return ['collections', '/collections/{collectionId}/locations', 'POST'] as const
}

export function getPostCollectionsCollectionIdLocationsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.collections>['locations']['post']>[0]
      options?: Parameters<ReturnType<typeof client.collections>['locations']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.collections>['locations']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.collections>['locations']['post']>[0]
            options?: Parameters<ReturnType<typeof client.collections>['locations']['post']>[1]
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
  const mutationDefaults = getPostCollectionsCollectionIdLocationsMutationOptions<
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

export function getCollectionsCollectionIdLocationsLocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['locations']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/locations/{locationId}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdLocationsLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['locations']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdLocationsLocationIdQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .locations(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdLocationsLocationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['locations']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdLocationsLocationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.collections>['locations']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdLocationsLocationIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .locations(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdLocationsLocationIdMutationKey() {
  return ['collections', '/collections/{collectionId}/locations/{locationId}', 'POST'] as const
}

export function getPostCollectionsCollectionIdLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['locations']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['locations']>['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .locations(toValue(params2))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdLocationsLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['locations']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.collections>['locations']>['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.collections>['locations']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['locations']>['post']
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
  const mutationDefaults = getPostCollectionsCollectionIdLocationsLocationIdMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(params, params2),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .locations.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdLocations<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdLocationsQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .locations.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .locations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdLocations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.collections>['instances']>['locations']['post']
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
  const mutationDefaults =
    getPostCollectionsCollectionIdInstancesInstanceIdLocationsMutationOptions<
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

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>[0]
  >,
) {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(
        params,
        params2,
        params3,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .locations(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
                >['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey
          >
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdQueryKey(
          params,
          params2,
          params3,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .collections(toValue(params))
          .instances(toValue(params2))
          .locations(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationKey() {
  return [
    'collections',
    '/collections/{collectionId}/instances/{instanceId}/locations/{locationId}',
    'POST',
  ] as const
}

export function getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>[0]
  >,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .collections(toValue(params))
        .instances(toValue(params2))
        .locations(toValue(params3))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCollectionsCollectionIdInstancesInstanceIdLocationsLocationId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.collections>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.collections>['instances']>[0]>,
  params3: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<typeof client.collections>['instances']>['locations']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.collections>['instances']>['locations']
              >['post']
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
  const mutationDefaults =
    getPostCollectionsCollectionIdInstancesInstanceIdLocationsLocationIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2, params3)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
