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

export function getEdgeConfigKey() {
  return ['edge-config'] as const
}

export function getRegistrationKey() {
  return ['registration'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getV10Key() {
  return ['v10'] as const
}

export function getV11Key() {
  return ['v11'] as const
}

export function getV12Key() {
  return ['v12'] as const
}

export function getV13Key() {
  return ['v13'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getV3Key() {
  return ['v3'] as const
}

export function getV4Key() {
  return ['v4'] as const
}

export function getV5Key() {
  return ['v5'] as const
}

export function getV6Key() {
  return ['v6'] as const
}

export function getV7Key() {
  return ['v7'] as const
}

export function getV8Key() {
  return ['v8'] as const
}

export function getV9Key() {
  return ['v9'] as const
}

export function getEdgeConfigQueryKey(
  options?: Parameters<(typeof client)['edge-config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config', keyArgs] as const
}

export function getEdgeConfigQueryOptions(
  options?: Parameters<(typeof client)['edge-config']['get']>[0],
) {
  return {
    queryKey: getEdgeConfigQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['edge-config'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeConfig<
  TData = Extract<
    Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client)['edge-config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client)['edge-config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEdgeConfigQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['edge-config'].get({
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

export function getPostEdgeConfigMutationKey() {
  return ['edge-config', '/edge-config', 'POST'] as const
}

export function getPostEdgeConfigMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['edge-config']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['edge-config']['post']>[0]
      options?: Parameters<(typeof client)['edge-config']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEdgeConfig<
  TError = Exclude<Awaited<ReturnType<(typeof client)['edge-config']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['edge-config']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client)['edge-config']['post']>[0]
            options?: Parameters<(typeof client)['edge-config']['post']>[1]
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
  const mutationDefaults = getPostEdgeConfigMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getEdgeConfigEdgeConfigIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}', toValue(params), keyArgs] as const
}

export function getEdgeConfigEdgeConfigIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeConfigEdgeConfigIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['edge-config'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeConfigEdgeConfigId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeConfigEdgeConfigIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeConfigEdgeConfigIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['edge-config'](toValue(params)).get({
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

export function getPutEdgeConfigEdgeConfigIdMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}', 'PUT'] as const
}

export function getPutEdgeConfigEdgeConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutEdgeConfigEdgeConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['put']>[1]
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
  const mutationDefaults = getPutEdgeConfigEdgeConfigIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteEdgeConfigEdgeConfigIdMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}', 'DELETE'] as const
}

export function getDeleteEdgeConfigEdgeConfigIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeConfigEdgeConfigIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeConfigEdgeConfigId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['delete']>[1]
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
  const mutationDefaults = getDeleteEdgeConfigEdgeConfigIdMutationOptions<TError, TOnMutateResult>(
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

export function getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'edge-config',
    '/edge-config/{edgeConfigId}/item/{edgeConfigItemKey}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['edge-config'](toValue(params))
        .item(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeConfigEdgeConfigIdItemEdgeConfigItemKey<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['edge-config']>['item']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['item']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEdgeConfigEdgeConfigIdItemEdgeConfigItemKeyQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['edge-config'](toValue(params))
          .item(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEdgeConfigEdgeConfigIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}/items', toValue(params), keyArgs] as const
}

export function getEdgeConfigEdgeConfigIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeConfigEdgeConfigIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['edge-config'](toValue(params)).items.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeConfigEdgeConfigIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeConfigEdgeConfigIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeConfigEdgeConfigIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['edge-config'](toValue(params)).items.get({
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

export function getPatchEdgeConfigEdgeConfigIdItemsMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/items', 'PATCH'] as const
}

export function getPatchEdgeConfigEdgeConfigIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchEdgeConfigEdgeConfigIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](toValue(params)).items.patch(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePatchEdgeConfigEdgeConfigIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['items']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['items']['patch']>[1]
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
  const mutationDefaults = getPatchEdgeConfigEdgeConfigIdItemsMutationOptions<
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

export function getPostEdgeConfigEdgeConfigIdTokenMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/token', 'POST'] as const
}

export function getPostEdgeConfigEdgeConfigIdTokenMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEdgeConfigEdgeConfigIdTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](toValue(params)).token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEdgeConfigEdgeConfigIdToken<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['token']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['token']['post']>[1]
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
  const mutationDefaults = getPostEdgeConfigEdgeConfigIdTokenMutationOptions<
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

export function getEdgeConfigEdgeConfigIdTokenTokenQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'edge-config',
    '/edge-config/{edgeConfigId}/token/{token}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getEdgeConfigEdgeConfigIdTokenTokenQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0]>,
  options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeConfigEdgeConfigIdTokenTokenQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['edge-config'](toValue(params))
        .token(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeConfigEdgeConfigIdTokenToken<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<(typeof client)['edge-config']>['token']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeConfigEdgeConfigIdTokenTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<(typeof client)['edge-config']>['token']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getEdgeConfigEdgeConfigIdTokenTokenQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['edge-config'](toValue(params))
          .token(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEdgeConfigEdgeConfigIdTokensQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['edge-config', '/edge-config/{edgeConfigId}/tokens', toValue(params), keyArgs] as const
}

export function getEdgeConfigEdgeConfigIdTokensQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0],
) {
  return {
    queryKey: computed(() => getEdgeConfigEdgeConfigIdTokensQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['edge-config'](toValue(params)).tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEdgeConfigEdgeConfigIdTokens<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEdgeConfigEdgeConfigIdTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getEdgeConfigEdgeConfigIdTokensQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['edge-config'](toValue(params)).tokens.get({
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

export function getDeleteEdgeConfigEdgeConfigIdTokensMutationKey() {
  return ['edge-config', '/edge-config/{edgeConfigId}/tokens', 'DELETE'] as const
}

export function getDeleteEdgeConfigEdgeConfigIdTokensMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[0]
      options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteEdgeConfigEdgeConfigIdTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['edge-config'](toValue(params)).tokens.delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteEdgeConfigEdgeConfigIdTokens<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client)['edge-config']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[0]
            options?: Parameters<ReturnType<(typeof client)['edge-config']>['tokens']['delete']>[1]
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
  const mutationDefaults = getDeleteEdgeConfigEdgeConfigIdTokensMutationOptions<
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

export function getPostRegistrationMutationKey() {
  return ['registration', '/registration', 'POST'] as const
}

export function getPostRegistrationMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.registration.post>[0]
      options?: Parameters<typeof client.registration.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRegistrationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.registration.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRegistration<
  TError = Exclude<Awaited<ReturnType<typeof client.registration.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.registration.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.registration.post>[0]
            options?: Parameters<typeof client.registration.post>[1]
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
  const mutationDefaults = getPostRegistrationMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getRegistrationVerifyQueryKey(
  options: Parameters<typeof client.registration.verify.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['registration', '/registration/verify', keyArgs] as const
}

export function getRegistrationVerifyQueryOptions(
  options: Parameters<typeof client.registration.verify.get>[0],
) {
  return {
    queryKey: getRegistrationVerifyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.registration.verify.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useRegistrationVerify<
  TData = Extract<
    Awaited<ReturnType<typeof client.registration.verify.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.registration.verify.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.registration.verify.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.registration.verify.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getRegistrationVerifyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.registration.verify.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getRegistrationVerifyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.registration.verify.get({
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

export function getV1DeploymentsDeploymentIdChecksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/deployments/{deploymentId}/checks', toValue(params), keyArgs] as const
}

export function getV1DeploymentsDeploymentIdChecksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1DeploymentsDeploymentIdChecksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .deployments(toValue(params))
        .checks.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DeploymentsDeploymentIdChecks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DeploymentsDeploymentIdChecksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1DeploymentsDeploymentIdChecksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .deployments(toValue(params))
          .checks.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1DeploymentsDeploymentIdChecksMutationKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks', 'POST'] as const
}

export function getPostV1DeploymentsDeploymentIdChecksMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeploymentsDeploymentIdChecksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .deployments(toValue(params))
        .checks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DeploymentsDeploymentIdChecks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.deployments>['checks']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.deployments>['checks']['post']>[1]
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
  const mutationDefaults = getPostV1DeploymentsDeploymentIdChecksMutationOptions<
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

export function getV1DeploymentsDeploymentIdChecksCheckIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/deployments/{deploymentId}/checks/{checkId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1DeploymentsDeploymentIdChecksCheckIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getV1DeploymentsDeploymentIdChecksCheckIdQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .deployments(toValue(params))
        .checks(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1DeploymentsDeploymentIdChecksCheckId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV1DeploymentsDeploymentIdChecksCheckIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV1DeploymentsDeploymentIdChecksCheckIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .deployments(toValue(params))
          .checks(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks/{checkId}', 'PATCH'] as const
}

export function getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .deployments(toValue(params))
        .checks(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DeploymentsDeploymentIdChecksCheckId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['patch']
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
  const mutationDefaults = getPatchV1DeploymentsDeploymentIdChecksCheckIdMutationOptions<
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

export function getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationKey() {
  return ['v1', '/v1/deployments/{deploymentId}/checks/{checkId}/rerequest', 'POST'] as const
}

export function getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .deployments(toValue(params))
        .checks(toValue(params2))
        .rerequest.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1DeploymentsDeploymentIdChecksCheckIdRerequest<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.deployments>['checks']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.deployments>['checks']>['rerequest']['post']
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
  const mutationDefaults = getPostV1DeploymentsDeploymentIdChecksCheckIdRerequestMutationOptions<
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

export function getPatchV1DomainsRecordsRecordIdMutationKey() {
  return ['v1', '/v1/domains/records/{recordId}', 'PATCH'] as const
}

export function getPatchV1DomainsRecordsRecordIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.domains.records>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1DomainsRecordsRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.domains.records(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1DomainsRecordsRecordId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.domains.records>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.domains.records>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.domains.records>['patch']>[1]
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
  const mutationDefaults = getPatchV1DomainsRecordsRecordIdMutationOptions<TError, TOnMutateResult>(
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

export function getV1IntegrationsConfigurationIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.integrations.configuration>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/configuration/{id}', toValue(params), keyArgs] as const
}

export function getV1IntegrationsConfigurationIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.integrations.configuration>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1IntegrationsConfigurationIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.integrations
        .configuration(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1IntegrationsConfigurationId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.integrations.configuration>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IntegrationsConfigurationIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1IntegrationsConfigurationIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.integrations
          .configuration(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1IntegrationsConfigurationIdMutationKey() {
  return ['v1', '/v1/integrations/configuration/{id}', 'DELETE'] as const
}

export function getDeleteV1IntegrationsConfigurationIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.integrations.configuration>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IntegrationsConfigurationIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations
        .configuration(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IntegrationsConfigurationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.integrations.configuration>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.integrations.configuration>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.integrations.configuration>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.integrations.configuration>['delete']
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
  const mutationDefaults = getDeleteV1IntegrationsConfigurationIdMutationOptions<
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

export function getV1IntegrationsConfigurationsQueryKey(
  options: Parameters<typeof client.v1.integrations.configurations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/configurations', keyArgs] as const
}

export function getV1IntegrationsConfigurationsQueryOptions(
  options: Parameters<typeof client.v1.integrations.configurations.get>[0],
) {
  return {
    queryKey: getV1IntegrationsConfigurationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.integrations.configurations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1IntegrationsConfigurations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v1.integrations.configurations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IntegrationsConfigurationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.integrations.configurations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IntegrationsConfigurationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.integrations.configurations.get({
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

export function getV1IntegrationsGitNamespacesQueryKey(
  options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/git-namespaces', keyArgs] as const
}

export function getV1IntegrationsGitNamespacesQueryOptions(
  options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0],
) {
  return {
    queryKey: getV1IntegrationsGitNamespacesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.integrations['git-namespaces'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1IntegrationsGitNamespaces<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.integrations)['git-namespaces']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IntegrationsGitNamespacesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.integrations)['git-namespaces']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IntegrationsGitNamespacesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.integrations['git-namespaces'].get({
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

export function getDeleteV1IntegrationsLogDrainsIdMutationKey() {
  return ['v1', '/v1/integrations/log-drains/{id}', 'DELETE'] as const
}

export function getDeleteV1IntegrationsLogDrainsIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1.integrations)['log-drains']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1IntegrationsLogDrainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.integrations['log-drains'](toValue(params)).delete(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1IntegrationsLogDrainsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1.integrations)['log-drains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.integrations)['log-drains']>['delete']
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
  const mutationDefaults = getDeleteV1IntegrationsLogDrainsIdMutationOptions<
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

export function getV1IntegrationsSearchRepoQueryKey(
  options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/integrations/search-repo', keyArgs] as const
}

export function getV1IntegrationsSearchRepoQueryOptions(
  options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0],
) {
  return {
    queryKey: getV1IntegrationsSearchRepoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.integrations['search-repo'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1IntegrationsSearchRepo<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1.integrations)['search-repo']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1IntegrationsSearchRepoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1.integrations)['search-repo']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1IntegrationsSearchRepoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.integrations['search-repo'].get({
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

export function getV1LogDrainsQueryKey(
  options?: Parameters<(typeof client.v1)['log-drains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log-drains', keyArgs] as const
}

export function getV1LogDrainsQueryOptions(
  options?: Parameters<(typeof client.v1)['log-drains']['get']>[0],
) {
  return {
    queryKey: getV1LogDrainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['log-drains'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1LogDrains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v1)['log-drains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LogDrainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['log-drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1LogDrainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['log-drains'].get({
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

export function getPostV1LogDrainsMutationKey() {
  return ['v1', '/v1/log-drains', 'POST'] as const
}

export function getPostV1LogDrainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['log-drains']['post']>[0]
      options?: Parameters<(typeof client.v1)['log-drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1LogDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['log-drains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1LogDrains<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['log-drains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['log-drains']['post']>[0]
            options?: Parameters<(typeof client.v1)['log-drains']['post']>[1]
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
  const mutationDefaults = getPostV1LogDrainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1LogDrainsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['log-drains']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/log-drains/{id}', toValue(params), keyArgs] as const
}

export function getV1LogDrainsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['log-drains']>[0]>,
  options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1LogDrainsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1['log-drains'](toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1LogDrainsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['log-drains']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1LogDrainsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1LogDrainsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1['log-drains'](toValue(params)).get({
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

export function getDeleteV1LogDrainsIdMutationKey() {
  return ['v1', '/v1/log-drains/{id}', 'DELETE'] as const
}

export function getDeleteV1LogDrainsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<(typeof client.v1)['log-drains']>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1LogDrainsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['log-drains'](toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1LogDrainsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<(typeof client.v1)['log-drains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['log-drains']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['log-drains']>['delete']>[1]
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
  const mutationDefaults = getDeleteV1LogDrainsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1ProjectsIdOrNameEnvIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['env']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/projects/{idOrName}/env/{id}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV1ProjectsIdOrNameEnvIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['env']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ProjectsIdOrNameEnvIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .projects(toValue(params))
        .env(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ProjectsIdOrNameEnvId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.projects>['env']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ProjectsIdOrNameEnvIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.projects>['env']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ProjectsIdOrNameEnvIdQueryKey(params, params2, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .projects(toValue(params))
          .env(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV1TeamsMutationKey() {
  return ['v1', '/v1/teams', 'POST'] as const
}

export function getPostV1TeamsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.teams.post>[0]
      options?: Parameters<typeof client.v1.teams.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Teams<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.teams.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.teams.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.teams.post>[0]
            options?: Parameters<typeof client.v1.teams.post>[1]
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
  const mutationDefaults = getPostV1TeamsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TeamsTeamIdMutationKey() {
  return ['v1', '/v1/teams/{teamId}', 'DELETE'] as const
}

export function getDeleteV1TeamsTeamIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TeamsTeamId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.teams>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['delete']>[1]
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
  const mutationDefaults = getDeleteV1TeamsTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV1TeamsTeamIdInvitesInviteIdMutationKey() {
  return ['v1', '/v1/teams/{teamId}/invites/{inviteId}', 'DELETE'] as const
}

export function getDeleteV1TeamsTeamIdInvitesInviteIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['invites']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TeamsTeamIdInvitesInviteIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .invites(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TeamsTeamIdInvitesInviteId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['invites']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['invites']>['delete']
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
  const mutationDefaults = getDeleteV1TeamsTeamIdInvitesInviteIdMutationOptions<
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

export function getPostV1TeamsTeamIdMembersMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members', 'POST'] as const
}

export function getPostV1TeamsTeamIdMembersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdMembersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(toValue(params)).members.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['members']['post']>[1]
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
  const mutationDefaults = getPostV1TeamsTeamIdMembersMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TeamsTeamIdMembersTeamsJoinMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members/teams/join', 'POST'] as const
}

export function getPostV1TeamsTeamIdMembersTeamsJoinMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdMembersTeamsJoinMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .members.teams.join.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdMembersTeamsJoin<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.teams>['members']['teams']['join']['post']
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
  const mutationDefaults = getPostV1TeamsTeamIdMembersTeamsJoinMutationOptions<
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

export function getDeleteV1TeamsTeamIdMembersUidMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members/{uid}', 'DELETE'] as const
}

export function getDeleteV1TeamsTeamIdMembersUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1TeamsTeamIdMembersUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .members(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1TeamsTeamIdMembersUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['members']>['delete']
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
  const mutationDefaults = getDeleteV1TeamsTeamIdMembersUidMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV1TeamsTeamIdMembersUidMutationKey() {
  return ['v1', '/v1/teams/{teamId}/members/{uid}', 'PATCH'] as const
}

export function getPatchV1TeamsTeamIdMembersUidMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['members']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1TeamsTeamIdMembersUidMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .members(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV1TeamsTeamIdMembersUid<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['members']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.teams>['members']>['patch']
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
  const mutationDefaults = getPatchV1TeamsTeamIdMembersUidMutationOptions<TError, TOnMutateResult>(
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

export function getPostV1TeamsTeamIdRequestMutationKey() {
  return ['v1', '/v1/teams/{teamId}/request', 'POST'] as const
}

export function getPostV1TeamsTeamIdRequestMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1TeamsTeamIdRequestMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.teams(toValue(params)).request.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1TeamsTeamIdRequest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.teams>['request']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.teams>['request']['post']>[1]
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
  const mutationDefaults = getPostV1TeamsTeamIdRequestMutationOptions<TError, TOnMutateResult>(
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

export function getV1TeamsTeamIdRequestUserIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['request']>[0]>,
) {
  return ['v1', '/v1/teams/{teamId}/request/{userId}', toValue(params), toValue(params2)] as const
}

export function getV1TeamsTeamIdRequestUserIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['request']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1TeamsTeamIdRequestUserIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .teams(toValue(params))
        .request(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1TeamsTeamIdRequestUserId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.teams>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v1.teams>['request']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1TeamsTeamIdRequestUserIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.teams>['request']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1TeamsTeamIdRequestUserIdQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .teams(toValue(params))
          .request(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1UserMutationKey() {
  return ['v1', '/v1/user', 'DELETE'] as const
}

export function getDeleteV1UserMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.delete>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.user.delete>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.user.delete>[0]
      options?: Parameters<typeof client.v1.user.delete>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1UserMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.user.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1User<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.user.delete>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.user.delete>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.user.delete>[0]
            options?: Parameters<typeof client.v1.user.delete>[1]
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
  const mutationDefaults = getDeleteV1UserMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksQueryKey(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks', keyArgs] as const
}

export function getV1WebhooksQueryOptions(options?: Parameters<typeof client.v1.webhooks.get>[0]) {
  return {
    queryKey: getV1WebhooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.webhooks.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Webhooks<
  TData = Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.get>>, { error: null }>['data'],
          ReturnType<typeof getV1WebhooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.webhooks.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1WebhooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.webhooks.get({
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

export function getPostV1WebhooksMutationKey() {
  return ['v1', '/v1/webhooks', 'POST'] as const
}

export function getPostV1WebhooksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.webhooks.post>[0]
      options?: Parameters<typeof client.v1.webhooks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1WebhooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.webhooks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.webhooks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.webhooks.post>[0]
            options?: Parameters<typeof client.v1.webhooks.post>[1]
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
  const mutationDefaults = getPostV1WebhooksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1WebhooksIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/webhooks/{id}', toValue(params), keyArgs] as const
}

export function getV1WebhooksIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1WebhooksIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1
        .webhooks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1WebhooksId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1WebhooksIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.webhooks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1WebhooksIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1
          .webhooks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV1WebhooksIdMutationKey() {
  return ['v1', '/v1/webhooks/{id}', 'DELETE'] as const
}

export function getDeleteV1WebhooksIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1WebhooksIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.webhooks(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV1WebhooksId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1.webhooks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.webhooks>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.webhooks>['delete']>[1]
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
  const mutationDefaults = getDeleteV1WebhooksIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV10ProjectsIdOrNameEnvMutationKey() {
  return ['v10', '/v10/projects/{idOrName}/env', 'POST'] as const
}

export function getPostV10ProjectsIdOrNameEnvMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v10.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV10ProjectsIdOrNameEnvMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v10.projects(toValue(params)).env.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV10ProjectsIdOrNameEnv<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v10.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v10.projects>['env']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v10.projects>['env']['post']>[1]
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
  const mutationDefaults = getPostV10ProjectsIdOrNameEnvMutationOptions<TError, TOnMutateResult>(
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

export function getV11DeploymentsDeploymentIdBuildsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v11.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v11', '/v11/deployments/{deploymentId}/builds', toValue(params), keyArgs] as const
}

export function getV11DeploymentsDeploymentIdBuildsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v11.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0],
) {
  return {
    queryKey: computed(() => getV11DeploymentsDeploymentIdBuildsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v11
        .deployments(toValue(params))
        .builds.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV11DeploymentsDeploymentIdBuilds<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v11.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v11.deployments>['builds']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV11DeploymentsDeploymentIdBuildsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v11.deployments>['builds']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV11DeploymentsDeploymentIdBuildsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v11
          .deployments(toValue(params))
          .builds.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV12DeploymentsIdCancelMutationKey() {
  return ['v12', '/v12/deployments/{id}/cancel', 'PATCH'] as const
}

export function getPatchV12DeploymentsIdCancelMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v12.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV12DeploymentsIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v12
        .deployments(toValue(params))
        .cancel.patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV12DeploymentsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v12.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v12.deployments>['cancel']['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v12.deployments>['cancel']['patch']>[1]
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
  const mutationDefaults = getPatchV12DeploymentsIdCancelMutationOptions<TError, TOnMutateResult>(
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

export function getPostV13DeploymentsMutationKey() {
  return ['v13', '/v13/deployments', 'POST'] as const
}

export function getPostV13DeploymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v13.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v13.deployments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v13.deployments.post>[0]
      options?: Parameters<typeof client.v13.deployments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV13DeploymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v13.deployments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV13Deployments<
  TError = Exclude<Awaited<ReturnType<typeof client.v13.deployments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v13.deployments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v13.deployments.post>[0]
            options?: Parameters<typeof client.v13.deployments.post>[1]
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
  const mutationDefaults = getPostV13DeploymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV13DeploymentsIdOrUrlQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v13.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v13', '/v13/deployments/{idOrUrl}', toValue(params), keyArgs] as const
}

export function getV13DeploymentsIdOrUrlQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v13.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0],
) {
  return {
    queryKey: computed(() => getV13DeploymentsIdOrUrlQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v13
        .deployments(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV13DeploymentsIdOrUrl<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v13.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV13DeploymentsIdOrUrlQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v13.deployments>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV13DeploymentsIdOrUrlQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v13
          .deployments(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV13DeploymentsIdMutationKey() {
  return ['v13', '/v13/deployments/{id}', 'DELETE'] as const
}

export function getDeleteV13DeploymentsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v13.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV13DeploymentsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v13.deployments(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV13DeploymentsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v13.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v13.deployments>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v13.deployments>['delete']>[1]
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
  const mutationDefaults = getDeleteV13DeploymentsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2AliasesAliasIdMutationKey() {
  return ['v2', '/v2/aliases/{aliasId}', 'DELETE'] as const
}

export function getDeleteV2AliasesAliasIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.aliases>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AliasesAliasIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.aliases(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AliasesAliasId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.aliases>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.aliases>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.aliases>['delete']>[1]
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
  const mutationDefaults = getDeleteV2AliasesAliasIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2DeploymentsIdOrUrlEventsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deployments/{idOrUrl}/events', toValue(params), keyArgs] as const
}

export function getV2DeploymentsIdOrUrlEventsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DeploymentsIdOrUrlEventsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .deployments(toValue(params))
        .events.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DeploymentsIdOrUrlEvents<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['events']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DeploymentsIdOrUrlEventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.deployments>['events']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DeploymentsIdOrUrlEventsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .deployments(toValue(params))
          .events.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2DeploymentsIdAliasesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/deployments/{id}/aliases', toValue(params), keyArgs] as const
}

export function getV2DeploymentsIdAliasesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2DeploymentsIdAliasesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .deployments(toValue(params))
        .aliases.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2DeploymentsIdAliases<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2DeploymentsIdAliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2DeploymentsIdAliasesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .deployments(toValue(params))
          .aliases.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2DeploymentsIdAliasesMutationKey() {
  return ['v2', '/v2/deployments/{id}/aliases', 'POST'] as const
}

export function getPostV2DeploymentsIdAliasesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DeploymentsIdAliasesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .deployments(toValue(params))
        .aliases.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DeploymentsIdAliases<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.deployments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.deployments>['aliases']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.deployments>['aliases']['post']>[1]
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
  const mutationDefaults = getPostV2DeploymentsIdAliasesMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2DomainsDomainRecordsMutationKey() {
  return ['v2', '/v2/domains/{domain}/records', 'POST'] as const
}

export function getPostV2DomainsDomainRecordsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2DomainsDomainRecordsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.domains(toValue(params)).records.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2DomainsDomainRecords<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.domains>['records']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.domains>['records']['post']>[1]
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
  const mutationDefaults = getPostV2DomainsDomainRecordsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2DomainsDomainRecordsRecordIdMutationKey() {
  return ['v2', '/v2/domains/{domain}/records/{recordId}', 'DELETE'] as const
}

export function getDeleteV2DomainsDomainRecordsRecordIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domains>['records']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2DomainsDomainRecordsRecordIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2
        .domains(toValue(params))
        .records(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2DomainsDomainRecordsRecordId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.domains>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v2.domains>['records']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.domains>['records']>['delete']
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
  const mutationDefaults = getDeleteV2DomainsDomainRecordsRecordIdMutationOptions<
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

export function getPostV2FilesMutationKey() {
  return ['v2', '/v2/files', 'POST'] as const
}

export function getPostV2FilesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<typeof client.v2.files.post>[0]
      options?: Parameters<typeof client.v2.files.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2FilesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.files.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Files<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.files.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.files.post>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<typeof client.v2.files.post>[0]
            options?: Parameters<typeof client.v2.files.post>[1]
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
  const mutationDefaults = getPostV2FilesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2IntegrationsLogDrainsQueryKey(
  options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/integrations/log-drains', keyArgs] as const
}

export function getV2IntegrationsLogDrainsQueryOptions(
  options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0],
) {
  return {
    queryKey: getV2IntegrationsLogDrainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.integrations['log-drains'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2IntegrationsLogDrains<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2IntegrationsLogDrainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v2.integrations)['log-drains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2IntegrationsLogDrainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.integrations['log-drains'].get({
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

export function getPostV2IntegrationsLogDrainsMutationKey() {
  return ['v2', '/v2/integrations/log-drains', 'POST'] as const
}

export function getPostV2IntegrationsLogDrainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[0]
      options?: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2IntegrationsLogDrainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.integrations['log-drains'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2IntegrationsLogDrains<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v2.integrations)['log-drains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[0]
            options?: Parameters<(typeof client.v2.integrations)['log-drains']['post']>[1]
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
  const mutationDefaults = getPostV2IntegrationsLogDrainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2SecretsIdOrNameMutationKey() {
  return ['v2', '/v2/secrets/{idOrName}', 'DELETE'] as const
}

export function getDeleteV2SecretsIdOrNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.secrets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2SecretsIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.secrets(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2SecretsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.secrets>['delete']>[1]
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
  const mutationDefaults = getDeleteV2SecretsIdOrNameMutationOptions<TError, TOnMutateResult>(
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

export function getPostV2SecretsNameMutationKey() {
  return ['v2', '/v2/secrets/{name}', 'POST'] as const
}

export function getPostV2SecretsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.secrets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.secrets>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.secrets>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SecretsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.secrets(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SecretsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.secrets>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.secrets>['post']>[1]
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
  const mutationDefaults = getPostV2SecretsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchV2SecretsNameMutationKey() {
  return ['v2', '/v2/secrets/{name}', 'PATCH'] as const
}

export function getPatchV2SecretsNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.secrets>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2SecretsNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.secrets(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2SecretsName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.secrets>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.secrets>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.secrets>['patch']>[1]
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
  const mutationDefaults = getPatchV2SecretsNameMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TeamsQueryKey(options?: Parameters<typeof client.v2.teams.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams', keyArgs] as const
}

export function getV2TeamsQueryOptions(options?: Parameters<typeof client.v2.teams.get>[0]) {
  return {
    queryKey: getV2TeamsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.teams.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Teams<
  TData = Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.teams.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.teams.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TeamsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.teams.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TeamsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.teams.get({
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

export function getV2TeamsTeamIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams/{teamId}', toValue(params), keyArgs] as const
}

export function getV2TeamsTeamIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TeamsTeamIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .teams(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TeamsTeamId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TeamsTeamIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TeamsTeamIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .teams(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchV2TeamsTeamIdMutationKey() {
  return ['v2', '/v2/teams/{teamId}', 'PATCH'] as const
}

export function getPatchV2TeamsTeamIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.teams>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.teams>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2TeamsTeamIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.teams(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2TeamsTeamId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.teams>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.teams>['patch']>[1]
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
  const mutationDefaults = getPatchV2TeamsTeamIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2TeamsTeamIdMembersQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/teams/{teamId}/members', toValue(params), keyArgs] as const
}

export function getV2TeamsTeamIdMembersQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2TeamsTeamIdMembersQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .teams(toValue(params))
        .members.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2TeamsTeamIdMembers<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.teams>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.teams>['members']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2TeamsTeamIdMembersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.teams>['members']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2TeamsTeamIdMembersQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .teams(toValue(params))
          .members.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2UserQueryKey() {
  return ['v2', '/v2/user'] as const
}

export function getV2UserQueryOptions(options?: Parameters<typeof client.v2.user.get>[0]) {
  return {
    queryKey: getV2UserQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2User<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
          ReturnType<typeof getV2UserQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2UserQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.user.get({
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

export function getV3EventsQueryKey(options?: Parameters<typeof client.v3.events.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/events', keyArgs] as const
}

export function getV3EventsQueryOptions(options?: Parameters<typeof client.v3.events.get>[0]) {
  return {
    queryKey: getV3EventsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.events.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Events<
  TData = Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.events.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.events.get>>, { error: null }>['data'],
          ReturnType<typeof getV3EventsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.events.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3EventsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.events.get({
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

export function getV3SecretsQueryKey(options?: Parameters<typeof client.v3.secrets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/secrets', keyArgs] as const
}

export function getV3SecretsQueryOptions(options?: Parameters<typeof client.v3.secrets.get>[0]) {
  return {
    queryKey: getV3SecretsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3.secrets.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV3Secrets<
  TData = Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v3.secrets.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v3.secrets.get>>, { error: null }>['data'],
          ReturnType<typeof getV3SecretsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v3.secrets.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV3SecretsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3.secrets.get({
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

export function getV3SecretsIdOrNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.secrets>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v3', '/v3/secrets/{idOrName}', toValue(params), keyArgs] as const
}

export function getV3SecretsIdOrNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.secrets>[0]>,
  options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0],
) {
  return {
    queryKey: computed(() => getV3SecretsIdOrNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v3
        .secrets(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV3SecretsIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.secrets>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.secrets>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV3SecretsIdOrNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v3.secrets>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV3SecretsIdOrNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v3
          .secrets(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV3UserTokensMutationKey() {
  return ['v3', '/v3/user/tokens', 'POST'] as const
}

export function getPostV3UserTokensMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.user.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v3.user.tokens.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v3.user.tokens.post>[0]
      options?: Parameters<typeof client.v3.user.tokens.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV3UserTokensMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.user.tokens.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV3UserTokens<
  TError = Exclude<Awaited<ReturnType<typeof client.v3.user.tokens.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v3.user.tokens.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v3.user.tokens.post>[0]
            options?: Parameters<typeof client.v3.user.tokens.post>[1]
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
  const mutationDefaults = getPostV3UserTokensMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV3UserTokensTokenIdMutationKey() {
  return ['v3', '/v3/user/tokens/{tokenId}', 'DELETE'] as const
}

export function getDeleteV3UserTokensTokenIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v3.user.tokens>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV3UserTokensTokenIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v3.user.tokens(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV3UserTokensTokenId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v3.user.tokens>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v3.user.tokens>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v3.user.tokens>['delete']>[1]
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
  const mutationDefaults = getDeleteV3UserTokensTokenIdMutationOptions<TError, TOnMutateResult>(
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

export function getV4AliasesQueryKey(options?: Parameters<typeof client.v4.aliases.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/aliases', keyArgs] as const
}

export function getV4AliasesQueryOptions(options?: Parameters<typeof client.v4.aliases.get>[0]) {
  return {
    queryKey: getV4AliasesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.aliases.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV4Aliases<
  TData = Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.aliases.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v4.aliases.get>>, { error: null }>['data'],
          ReturnType<typeof getV4AliasesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v4.aliases.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4AliasesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.aliases.get({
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

export function getV4AliasesIdOrAliasQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.aliases>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/aliases/{idOrAlias}', toValue(params), keyArgs] as const
}

export function getV4AliasesIdOrAliasQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.aliases>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0],
) {
  return {
    queryKey: computed(() => getV4AliasesIdOrAliasQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .aliases(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4AliasesIdOrAlias<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.aliases>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.aliases>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4AliasesIdOrAliasQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.aliases>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV4AliasesIdOrAliasQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .aliases(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV4DomainsMutationKey() {
  return ['v4', '/v4/domains', 'POST'] as const
}

export function getPostV4DomainsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.domains.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.domains.post>[0]
      options?: Parameters<typeof client.v4.domains.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4DomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4Domains<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v4.domains.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v4.domains.post>[0]
            options?: Parameters<typeof client.v4.domains.post>[1]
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
  const mutationDefaults = getPostV4DomainsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV4DomainsBuyMutationKey() {
  return ['v4', '/v4/domains/buy', 'POST'] as const
}

export function getPostV4DomainsBuyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.buy.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v4.domains.buy.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v4.domains.buy.post>[0]
      options?: Parameters<typeof client.v4.domains.buy.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV4DomainsBuyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v4.domains.buy.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV4DomainsBuy<
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.buy.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v4.domains.buy.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v4.domains.buy.post>[0]
            options?: Parameters<typeof client.v4.domains.buy.post>[1]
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
  const mutationDefaults = getPostV4DomainsBuyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV4DomainsPriceQueryKey(
  options: Parameters<typeof client.v4.domains.price.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/price', keyArgs] as const
}

export function getV4DomainsPriceQueryOptions(
  options: Parameters<typeof client.v4.domains.price.get>[0],
) {
  return {
    queryKey: getV4DomainsPriceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.domains.price.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV4DomainsPrice<
  TData = Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.price.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v4.domains.price.get>>, { error: null }>['data'],
          ReturnType<typeof getV4DomainsPriceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.domains.price.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4DomainsPriceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.domains.price.get({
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

export function getV4DomainsStatusQueryKey(
  options: Parameters<typeof client.v4.domains.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/status', keyArgs] as const
}

export function getV4DomainsStatusQueryOptions(
  options: Parameters<typeof client.v4.domains.status.get>[0],
) {
  return {
    queryKey: getV4DomainsStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4.domains.status.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV4DomainsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v4.domains.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v4.domains.status.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v4.domains.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v4.domains.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4DomainsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v4.domains.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV4DomainsStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4.domains.status.get({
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

export function getV4DomainsDomainRecordsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v4', '/v4/domains/{domain}/records', toValue(params), keyArgs] as const
}

export function getV4DomainsDomainRecordsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0],
) {
  return {
    queryKey: computed(() => getV4DomainsDomainRecordsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v4
        .domains(toValue(params))
        .records.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV4DomainsDomainRecords<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v4.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v4.domains>['records']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV4DomainsDomainRecordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v4.domains>['records']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV4DomainsDomainRecordsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v4
          .domains(toValue(params))
          .records.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV5DomainsQueryKey(options?: Parameters<typeof client.v5.domains.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v5', '/v5/domains', keyArgs] as const
}

export function getV5DomainsQueryOptions(options?: Parameters<typeof client.v5.domains.get>[0]) {
  return {
    queryKey: getV5DomainsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v5.domains.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV5Domains<
  TData = Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.domains.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v5.domains.get>>, { error: null }>['data'],
          ReturnType<typeof getV5DomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v5.domains.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV5DomainsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v5.domains.get({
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

export function getV5DomainsDomainQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v5.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v5', '/v5/domains/{domain}', toValue(params), keyArgs] as const
}

export function getV5DomainsDomainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v5.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0],
) {
  return {
    queryKey: computed(() => getV5DomainsDomainQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v5
        .domains(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV5DomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v5.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v5.domains>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV5DomainsDomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v5.domains>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV5DomainsDomainQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v5
          .domains(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV5UserTokensQueryKey() {
  return ['v5', '/v5/user/tokens'] as const
}

export function getV5UserTokensQueryOptions(
  options?: Parameters<typeof client.v5.user.tokens.get>[0],
) {
  return {
    queryKey: getV5UserTokensQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v5.user.tokens.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV5UserTokens<
  TData = Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v5.user.tokens.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v5.user.tokens.get>>, { error: null }>['data'],
          ReturnType<typeof getV5UserTokensQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v5.user.tokens.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV5UserTokensQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v5.user.tokens.get({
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

export function getV5UserTokensTokenIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v5.user.tokens>[0]>,
) {
  return ['v5', '/v5/user/tokens/{tokenId}', toValue(params)] as const
}

export function getV5UserTokensTokenIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v5.user.tokens>[0]>,
  options?: Parameters<ReturnType<typeof client.v5.user.tokens>['get']>[0],
) {
  return {
    queryKey: computed(() => getV5UserTokensTokenIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v5.user
        .tokens(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV5UserTokensTokenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v5.user.tokens>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v5.user.tokens>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV5UserTokensTokenIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v5.user.tokens>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV5UserTokensTokenIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v5.user
          .tokens(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV6DeploymentsQueryKey(
  options?: Parameters<typeof client.v6.deployments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments', keyArgs] as const
}

export function getV6DeploymentsQueryOptions(
  options?: Parameters<typeof client.v6.deployments.get>[0],
) {
  return {
    queryKey: getV6DeploymentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v6.deployments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV6Deployments<
  TData = Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v6.deployments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v6.deployments.get>>, { error: null }>['data'],
          ReturnType<typeof getV6DeploymentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v6.deployments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV6DeploymentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v6.deployments.get({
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

export function getV6DeploymentsIdFilesQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/deployments/{id}/files', toValue(params), keyArgs] as const
}

export function getV6DeploymentsIdFilesQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.deployments>[0]>,
  options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0],
) {
  return {
    queryKey: computed(() => getV6DeploymentsIdFilesQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v6
        .deployments(toValue(params))
        .files.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV6DeploymentsIdFiles<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.deployments>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v6.deployments>['files']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV6DeploymentsIdFilesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v6.deployments>['files']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV6DeploymentsIdFilesQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v6
          .deployments(toValue(params))
          .files.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV6DeploymentsIdFilesFileIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v6.deployments>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v6',
    '/v6/deployments/{id}/files/{fileId}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV6DeploymentsIdFilesFileIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v6.deployments>['files']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV6DeploymentsIdFilesFileIdQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v6
        .deployments(toValue(params))
        .files(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV6DeploymentsIdFilesFileId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.deployments>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v6.deployments>['files']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV6DeploymentsIdFilesFileIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v6.deployments>['files']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV6DeploymentsIdFilesFileIdQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v6
          .deployments(toValue(params))
          .files(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV6DomainsDomainMutationKey() {
  return ['v6', '/v6/domains/{domain}', 'DELETE'] as const
}

export function getDeleteV6DomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v6.domains>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV6DomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v6.domains(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV6DomainsDomain<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.domains>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v6.domains>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v6.domains>['delete']>[1]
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
  const mutationDefaults = getDeleteV6DomainsDomainMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV6DomainsDomainConfigQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v6', '/v6/domains/{domain}/config', toValue(params), keyArgs] as const
}

export function getV6DomainsDomainConfigQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.domains>[0]>,
  options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0],
) {
  return {
    queryKey: computed(() => getV6DomainsDomainConfigQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v6
        .domains(toValue(params))
        .config.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV6DomainsDomainConfig<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v6.domains>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v6.domains>['config']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV6DomainsDomainConfigQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v6.domains>['config']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV6DomainsDomainConfigQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v6
          .domains(toValue(params))
          .config.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV7CertsMutationKey() {
  return ['v7', '/v7/certs', 'PUT'] as const
}

export function getPutV7CertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.put>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v7.certs.put>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v7.certs.put>[0]
      options?: Parameters<typeof client.v7.certs.put>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV7CertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v7.certs.put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV7Certs<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.put>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v7.certs.put>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v7.certs.put>[0]
            options?: Parameters<typeof client.v7.certs.put>[1]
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
  const mutationDefaults = getPutV7CertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV7CertsMutationKey() {
  return ['v7', '/v7/certs', 'POST'] as const
}

export function getPostV7CertsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v7.certs.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v7.certs.post>[0]
      options?: Parameters<typeof client.v7.certs.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV7CertsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v7.certs.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV7Certs<
  TError = Exclude<Awaited<ReturnType<typeof client.v7.certs.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v7.certs.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v7.certs.post>[0]
            options?: Parameters<typeof client.v7.certs.post>[1]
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
  const mutationDefaults = getPostV7CertsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV7CertsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v7.certs>[0]>,
  options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v7', '/v7/certs/{id}', toValue(params), keyArgs] as const
}

export function getV7CertsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v7.certs>[0]>,
  options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0],
) {
  return {
    queryKey: computed(() => getV7CertsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v7
        .certs(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV7CertsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v7.certs>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v7.certs>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV7CertsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v7.certs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV7CertsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v7
          .certs(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV7CertsIdMutationKey() {
  return ['v7', '/v7/certs/{id}', 'DELETE'] as const
}

export function getDeleteV7CertsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v7.certs>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV7CertsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v7.certs(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV7CertsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v7.certs>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v7.certs>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v7.certs>['delete']>[1]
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
  const mutationDefaults = getDeleteV7CertsIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV8ArtifactsMutationKey() {
  return ['v8', '/v8/artifacts', 'POST'] as const
}

export function getPostV8ArtifactsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v8.artifacts.post>[0]
      options?: Parameters<typeof client.v8.artifacts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV8ArtifactsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v8.artifacts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV8Artifacts<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v8.artifacts.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v8.artifacts.post>[0]
            options?: Parameters<typeof client.v8.artifacts.post>[1]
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
  const mutationDefaults = getPostV8ArtifactsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV8ArtifactsEventsMutationKey() {
  return ['v8', '/v8/artifacts/events', 'POST'] as const
}

export function getPostV8ArtifactsEventsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v8.artifacts.events.post>[0]
      options?: Parameters<typeof client.v8.artifacts.events.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV8ArtifactsEventsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v8.artifacts.events.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV8ArtifactsEvents<
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.events.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v8.artifacts.events.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v8.artifacts.events.post>[0]
            options?: Parameters<typeof client.v8.artifacts.events.post>[1]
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
  const mutationDefaults = getPostV8ArtifactsEventsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV8ArtifactsStatusQueryKey(
  options?: Parameters<typeof client.v8.artifacts.status.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/status', keyArgs] as const
}

export function getV8ArtifactsStatusQueryOptions(
  options?: Parameters<typeof client.v8.artifacts.status.get>[0],
) {
  return {
    queryKey: getV8ArtifactsStatusQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v8.artifacts.status.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV8ArtifactsStatus<
  TData = Extract<
    Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v8.artifacts.status.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v8.artifacts.status.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV8ArtifactsStatusQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v8.artifacts.status.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV8ArtifactsStatusQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v8.artifacts.status.get({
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

export function getV8ArtifactsHashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>,
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/{hash}', toValue(params), keyArgs] as const
}

export function getV8ArtifactsHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>,
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0],
) {
  return {
    queryKey: computed(() => getV8ArtifactsHashQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v8
        .artifacts(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV8ArtifactsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV8ArtifactsHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV8ArtifactsHashQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v8
          .artifacts(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPutV8ArtifactsHashMutationKey() {
  return ['v8', '/v8/artifacts/{hash}', 'PUT'] as const
}

export function getPutV8ArtifactsHashMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[0]
      options: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV8ArtifactsHashMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v8.artifacts(toValue(params)).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePutV8ArtifactsHash<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[0]
            options: Parameters<ReturnType<typeof client.v8.artifacts>['put']>[1]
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
  const mutationDefaults = getPutV8ArtifactsHashMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getHeadV8ArtifactsHashQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>,
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v8', '/v8/artifacts/{hash}', toValue(params), keyArgs] as const
}

export function getHeadV8ArtifactsHashQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>,
  options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0],
) {
  return {
    queryKey: computed(() => getHeadV8ArtifactsHashQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v8
        .artifacts(toValue(params))
        .head({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useHeadV8ArtifactsHash<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v8.artifacts>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v8.artifacts>['head']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getHeadV8ArtifactsHashQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v8.artifacts>['head']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getHeadV8ArtifactsHashQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v8
          .artifacts(toValue(params))
          .head({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV9ProjectsQueryKey(options?: Parameters<typeof client.v9.projects.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects', keyArgs] as const
}

export function getV9ProjectsQueryOptions(options?: Parameters<typeof client.v9.projects.get>[0]) {
  return {
    queryKey: getV9ProjectsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v9.projects.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV9Projects<
  TData = Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v9.projects.get>>, { error: null }>['data'],
          ReturnType<typeof getV9ProjectsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v9.projects.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV9ProjectsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v9.projects.get({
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

export function getPostV9ProjectsMutationKey() {
  return ['v9', '/v9/projects', 'POST'] as const
}

export function getPostV9ProjectsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v9.projects.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v9.projects.post>[0]
      options?: Parameters<typeof client.v9.projects.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV9ProjectsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV9Projects<
  TError = Exclude<Awaited<ReturnType<typeof client.v9.projects.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v9.projects.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v9.projects.post>[0]
            options?: Parameters<typeof client.v9.projects.post>[1]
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
  const mutationDefaults = getPostV9ProjectsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV9ProjectsIdOrNameQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}', toValue(params), keyArgs] as const
}

export function getV9ProjectsIdOrNameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0],
) {
  return {
    queryKey: computed(() => getV9ProjectsIdOrNameQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV9ProjectsIdOrName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV9ProjectsIdOrNameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV9ProjectsIdOrNameQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v9
          .projects(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV9ProjectsIdOrNameMutationKey() {
  return ['v9', '/v9/projects/{idOrName}', 'DELETE'] as const
}

export function getDeleteV9ProjectsIdOrNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV9ProjectsIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(toValue(params)).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v9.projects>['delete']>[1]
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
  const mutationDefaults = getDeleteV9ProjectsIdOrNameMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV9ProjectsIdOrNameMutationKey() {
  return ['v9', '/v9/projects/{idOrName}', 'PATCH'] as const
}

export function getPatchV9ProjectsIdOrNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v9.projects>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v9.projects>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV9ProjectsIdOrNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV9ProjectsIdOrName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v9.projects>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v9.projects>['patch']>[1]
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
  const mutationDefaults = getPatchV9ProjectsIdOrNameMutationOptions<TError, TOnMutateResult>(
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

export function getV9ProjectsIdOrNameDomainsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/domains', toValue(params), keyArgs] as const
}

export function getV9ProjectsIdOrNameDomainsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0],
) {
  return {
    queryKey: computed(() => getV9ProjectsIdOrNameDomainsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .domains.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV9ProjectsIdOrNameDomains<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV9ProjectsIdOrNameDomainsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV9ProjectsIdOrNameDomainsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v9
          .projects(toValue(params))
          .domains.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV9ProjectsIdOrNameDomainsMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains', 'POST'] as const
}

export function getPostV9ProjectsIdOrNameDomainsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV9ProjectsIdOrNameDomainsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9.projects(toValue(params)).domains.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV9ProjectsIdOrNameDomains<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['domains']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v9.projects>['domains']['post']>[1]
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
  const mutationDefaults = getPostV9ProjectsIdOrNameDomainsMutationOptions<TError, TOnMutateResult>(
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

export function getV9ProjectsIdOrNameDomainsDomainQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v9',
    '/v9/projects/{idOrName}/domains/{domain}',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV9ProjectsIdOrNameDomainsDomainQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0],
) {
  return {
    queryKey: computed(() => getV9ProjectsIdOrNameDomainsDomainQueryKey(params, params2, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .domains(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV9ProjectsIdOrNameDomainsDomain<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV9ProjectsIdOrNameDomainsDomainQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV9ProjectsIdOrNameDomainsDomainQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v9
          .projects(toValue(params))
          .domains(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV9ProjectsIdOrNameDomainsDomainMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', 'DELETE'] as const
}

export function getDeleteV9ProjectsIdOrNameDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV9ProjectsIdOrNameDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .domains(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['delete']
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
  const mutationDefaults = getDeleteV9ProjectsIdOrNameDomainsDomainMutationOptions<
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

export function getPatchV9ProjectsIdOrNameDomainsDomainMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}', 'PATCH'] as const
}

export function getPatchV9ProjectsIdOrNameDomainsDomainMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV9ProjectsIdOrNameDomainsDomainMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .domains(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV9ProjectsIdOrNameDomainsDomain<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['patch']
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
  const mutationDefaults = getPatchV9ProjectsIdOrNameDomainsDomainMutationOptions<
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

export function getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/domains/{domain}/verify', 'POST'] as const
}

export function getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
      >[0]
      options?: Parameters<
        ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .domains(toValue(params2))
        .verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV9ProjectsIdOrNameDomainsDomainVerify<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['domains']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['domains']>['verify']['post']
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
  const mutationDefaults = getPostV9ProjectsIdOrNameDomainsDomainVerifyMutationOptions<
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

export function getV9ProjectsIdOrNameEnvQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v9', '/v9/projects/{idOrName}/env', toValue(params), keyArgs] as const
}

export function getV9ProjectsIdOrNameEnvQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0],
) {
  return {
    queryKey: computed(() => getV9ProjectsIdOrNameEnvQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .env.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV9ProjectsIdOrNameEnv<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v9.projects>['env']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV9ProjectsIdOrNameEnvQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v9.projects>['env']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV9ProjectsIdOrNameEnvQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v9
          .projects(toValue(params))
          .env.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDeleteV9ProjectsIdOrNameEnvIdMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/env/{id}', 'DELETE'] as const
}

export function getDeleteV9ProjectsIdOrNameEnvIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['env']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV9ProjectsIdOrNameEnvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .env(toValue(params2))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV9ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['env']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['env']>['delete']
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
  const mutationDefaults = getDeleteV9ProjectsIdOrNameEnvIdMutationOptions<TError, TOnMutateResult>(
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

export function getPatchV9ProjectsIdOrNameEnvIdMutationKey() {
  return ['v9', '/v9/projects/{idOrName}/env/{id}', 'PATCH'] as const
}

export function getPatchV9ProjectsIdOrNameEnvIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['env']>[0]>,
) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV9ProjectsIdOrNameEnvIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v9
        .projects(toValue(params))
        .env(toValue(params2))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV9ProjectsIdOrNameEnvId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v9.projects>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.v9.projects>['env']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v9.projects>['env']>['patch']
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
  const mutationDefaults = getPatchV9ProjectsIdOrNameEnvIdMutationOptions<TError, TOnMutateResult>(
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
