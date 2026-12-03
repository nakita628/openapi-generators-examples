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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2AiAudioDescriptorsQueryKey(
  options?: Parameters<typeof client.v2.ai.audio.descriptors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ai/audio/descriptors', keyArgs] as const
}

export function getV2AiAudioDescriptorsQueryOptions(
  options?: Parameters<typeof client.v2.ai.audio.descriptors.get>[0],
) {
  return {
    queryKey: getV2AiAudioDescriptorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.ai.audio.descriptors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AiAudioDescriptors<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AiAudioDescriptorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.ai.audio.descriptors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AiAudioDescriptorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.ai.audio.descriptors.get({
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

export function getV2AiAudioInstrumentsQueryKey(
  options?: Parameters<typeof client.v2.ai.audio.instruments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ai/audio/instruments', keyArgs] as const
}

export function getV2AiAudioInstrumentsQueryOptions(
  options?: Parameters<typeof client.v2.ai.audio.instruments.get>[0],
) {
  return {
    queryKey: getV2AiAudioInstrumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.ai.audio.instruments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AiAudioInstruments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AiAudioInstrumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.ai.audio.instruments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AiAudioInstrumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.ai.audio.instruments.get({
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

export function getV2AiAudioRendersQueryKey(
  options: Parameters<typeof client.v2.ai.audio.renders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ai/audio/renders', keyArgs] as const
}

export function getV2AiAudioRendersQueryOptions(
  options: Parameters<typeof client.v2.ai.audio.renders.get>[0],
) {
  return {
    queryKey: getV2AiAudioRendersQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.ai.audio.renders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AiAudioRenders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AiAudioRendersQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.ai.audio.renders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AiAudioRendersQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.ai.audio.renders.get({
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

export function getPostV2AiAudioRendersMutationKey() {
  return ['v2', '/v2/ai/audio/renders', 'POST'] as const
}

export function getPostV2AiAudioRendersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.renders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.ai.audio.renders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.ai.audio.renders.post>[0]
      options?: Parameters<typeof client.v2.ai.audio.renders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AiAudioRendersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.ai.audio.renders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AiAudioRenders<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.renders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.ai.audio.renders.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.ai.audio.renders.post>[0]
            options?: Parameters<typeof client.v2.ai.audio.renders.post>[1]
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
  const mutationDefaults = getPostV2AiAudioRendersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AudioQueryKey(options: Parameters<typeof client.v2.audio.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio', keyArgs] as const
}

export function getV2AudioQueryOptions(options: Parameters<typeof client.v2.audio.get>[0]) {
  return {
    queryKey: getV2AudioQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Audio<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AudioQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.audio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AudioQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio.get({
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

export function getV2AudioCollectionsQueryKey(
  options?: Parameters<typeof client.v2.audio.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/collections', keyArgs] as const
}

export function getV2AudioCollectionsQueryOptions(
  options?: Parameters<typeof client.v2.audio.collections.get>[0],
) {
  return {
    queryKey: getV2AudioCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.collections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AudioCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AudioCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio.collections.get({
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

export function getPostV2AudioCollectionsMutationKey() {
  return ['v2', '/v2/audio/collections', 'POST'] as const
}

export function getPostV2AudioCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.audio.collections.post>[0]
      options?: Parameters<typeof client.v2.audio.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AudioCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AudioCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.collections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.audio.collections.post>[0]
            options?: Parameters<typeof client.v2.audio.collections.post>[1]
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
  const mutationDefaults = getPostV2AudioCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2AudioCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/collections/{id}', toValue(params), keyArgs] as const
}

export function getV2AudioCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AudioCollectionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AudioCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.audio.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AudioCollectionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AudioCollectionsIdMutationKey() {
  return ['v2', '/v2/audio/collections/{id}', 'POST'] as const
}

export function getPostV2AudioCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.audio.collections>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.audio.collections>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AudioCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio.collections(toValue(params)).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AudioCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.audio.collections>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.audio.collections>['post']>[1]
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
  const mutationDefaults = getPostV2AudioCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2AudioCollectionsIdMutationKey() {
  return ['v2', '/v2/audio/collections/{id}', 'DELETE'] as const
}

export function getDeleteV2AudioCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.audio.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.audio.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AudioCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio
        .collections(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AudioCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.audio.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.audio.collections>['delete']>[1]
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
  const mutationDefaults = getDeleteV2AudioCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2AudioCollectionsIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/collections/{id}/items', toValue(params), keyArgs] as const
}

export function getV2AudioCollectionsIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AudioCollectionsIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio
        .collections(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioCollectionsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AudioCollectionsIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AudioCollectionsIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio
          .collections(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2AudioCollectionsIdItemsMutationKey() {
  return ['v2', '/v2/audio/collections/{id}/items', 'POST'] as const
}

export function getPostV2AudioCollectionsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AudioCollectionsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio
        .collections(toValue(params))
        .items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AudioCollectionsIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['post']>[1]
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
  const mutationDefaults = getPostV2AudioCollectionsIdItemsMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2AudioCollectionsIdItemsMutationKey() {
  return ['v2', '/v2/audio/collections/{id}/items', 'DELETE'] as const
}

export function getDeleteV2AudioCollectionsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2AudioCollectionsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio
        .collections(toValue(params))
        .items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2AudioCollectionsIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.audio.collections>['items']['delete']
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
  const mutationDefaults = getDeleteV2AudioCollectionsIdItemsMutationOptions<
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

export function getV2AudioGenresQueryKey(
  options?: Parameters<typeof client.v2.audio.genres.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/genres', keyArgs] as const
}

export function getV2AudioGenresQueryOptions(
  options?: Parameters<typeof client.v2.audio.genres.get>[0],
) {
  return {
    queryKey: getV2AudioGenresQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioGenres<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AudioGenresQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AudioGenresQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio.genres.get({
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

export function getV2AudioInstrumentsQueryKey(
  options?: Parameters<typeof client.v2.audio.instruments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/instruments', keyArgs] as const
}

export function getV2AudioInstrumentsQueryOptions(
  options?: Parameters<typeof client.v2.audio.instruments.get>[0],
) {
  return {
    queryKey: getV2AudioInstrumentsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio.instruments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioInstruments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.instruments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.instruments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.instruments.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.instruments.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AudioInstrumentsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.instruments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AudioInstrumentsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio.instruments.get({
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

export function getV2AudioLicensesQueryKey(
  options?: Parameters<typeof client.v2.audio.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/licenses', keyArgs] as const
}

export function getV2AudioLicensesQueryOptions(
  options?: Parameters<typeof client.v2.audio.licenses.get>[0],
) {
  return {
    queryKey: getV2AudioLicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.licenses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.licenses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AudioLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AudioLicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio.licenses.get({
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

export function getPostV2AudioLicensesMutationKey() {
  return ['v2', '/v2/audio/licenses', 'POST'] as const
}

export function getPostV2AudioLicensesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.licenses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.audio.licenses.post>[0]
      options?: Parameters<typeof client.v2.audio.licenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AudioLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio.licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AudioLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.audio.licenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.audio.licenses.post>[0]
            options?: Parameters<typeof client.v2.audio.licenses.post>[1]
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
  const mutationDefaults = getPostV2AudioLicensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2AudioLicensesIdDownloadsMutationKey() {
  return ['v2', '/v2/audio/licenses/{id}/downloads', 'POST'] as const
}

export function getPostV2AudioLicensesIdDownloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.licenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio.licenses>['downloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.audio.licenses>['downloads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.audio.licenses>['downloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2AudioLicensesIdDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.audio
        .licenses(toValue(params))
        .downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2AudioLicensesIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio.licenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio.licenses>['downloads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.audio.licenses>['downloads']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.audio.licenses>['downloads']['post']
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
  const mutationDefaults = getPostV2AudioLicensesIdDownloadsMutationOptions<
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

export function getV2AudioMoodsQueryKey(options?: Parameters<typeof client.v2.audio.moods.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/moods', keyArgs] as const
}

export function getV2AudioMoodsQueryOptions(
  options?: Parameters<typeof client.v2.audio.moods.get>[0],
) {
  return {
    queryKey: getV2AudioMoodsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio.moods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioMoods<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.moods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AudioMoodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.moods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AudioMoodsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio.moods.get({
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

export function getV2AudioSearchQueryKey(
  options?: Parameters<typeof client.v2.audio.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/search', keyArgs] as const
}

export function getV2AudioSearchQueryOptions(
  options?: Parameters<typeof client.v2.audio.search.get>[0],
) {
  return {
    queryKey: getV2AudioSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.audio.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
          ReturnType<typeof getV2AudioSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2AudioSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.audio.search.get({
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

export function getV2AudioIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.audio>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/{id}', toValue(params), keyArgs] as const
}

export function getV2AudioIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.audio>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2AudioIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .audio(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2AudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.audio>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2AudioIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.audio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2AudioIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .audio(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2BulkSearchImagesMutationKey() {
  return ['v2', '/v2/bulk_search/images', 'POST'] as const
}

export function getPostV2BulkSearchImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bulk_search.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.bulk_search.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.bulk_search.images.post>[0]
      options?: Parameters<typeof client.v2.bulk_search.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2BulkSearchImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.bulk_search.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2BulkSearchImages<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.bulk_search.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.bulk_search.images.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.bulk_search.images.post>[0]
            options?: Parameters<typeof client.v2.bulk_search.images.post>[1]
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
  const mutationDefaults = getPostV2BulkSearchImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CatalogCollectionsQueryKey(
  options?: Parameters<typeof client.v2.catalog.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/collections', keyArgs] as const
}

export function getV2CatalogCollectionsQueryOptions(
  options?: Parameters<typeof client.v2.catalog.collections.get>[0],
) {
  return {
    queryKey: getV2CatalogCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.catalog.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CatalogCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.catalog.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.catalog.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.catalog.collections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CatalogCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CatalogCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.catalog.collections.get({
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

export function getPostV2CatalogCollectionsMutationKey() {
  return ['v2', '/v2/catalog/collections', 'POST'] as const
}

export function getPostV2CatalogCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.catalog.collections.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.catalog.collections.post>[0]
      options?: Parameters<typeof client.v2.catalog.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.catalog.collections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.catalog.collections.post>[0]
            options?: Parameters<typeof client.v2.catalog.collections.post>[1]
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
  const mutationDefaults = getPostV2CatalogCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteV2CatalogCollectionsCollectionIdMutationKey() {
  return ['v2', '/v2/catalog/collections/{collection_id}', 'DELETE'] as const
}

export function getDeleteV2CatalogCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.catalog.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.catalog.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CatalogCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog
        .collections(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CatalogCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.catalog.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.catalog.collections>['delete']>[1]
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
  const mutationDefaults = getDeleteV2CatalogCollectionsCollectionIdMutationOptions<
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

export function getPatchV2CatalogCollectionsCollectionIdMutationKey() {
  return ['v2', '/v2/catalog/collections/{collection_id}', 'PATCH'] as const
}

export function getPatchV2CatalogCollectionsCollectionIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.catalog.collections>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v2.catalog.collections>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV2CatalogCollectionsCollectionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog
        .collections(toValue(params))
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchV2CatalogCollectionsCollectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.catalog.collections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2.catalog.collections>['patch']>[1]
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
  const mutationDefaults = getPatchV2CatalogCollectionsCollectionIdMutationOptions<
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

export function getPostV2CatalogCollectionsCollectionIdItemsMutationKey() {
  return ['v2', '/v2/catalog/collections/{collection_id}/items', 'POST'] as const
}

export function getPostV2CatalogCollectionsCollectionIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.catalog.collections>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.catalog.collections>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CatalogCollectionsCollectionIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog
        .collections(toValue(params))
        .items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CatalogCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.catalog.collections>['items']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.catalog.collections>['items']['post']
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
  const mutationDefaults = getPostV2CatalogCollectionsCollectionIdItemsMutationOptions<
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

export function getDeleteV2CatalogCollectionsCollectionIdItemsMutationKey() {
  return ['v2', '/v2/catalog/collections/{collection_id}/items', 'DELETE'] as const
}

export function getDeleteV2CatalogCollectionsCollectionIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2CatalogCollectionsCollectionIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.catalog
        .collections(toValue(params))
        .items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2CatalogCollectionsCollectionIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.catalog.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.catalog.collections>['items']['delete']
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
  const mutationDefaults = getDeleteV2CatalogCollectionsCollectionIdItemsMutationOptions<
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

export function getV2CatalogSearchQueryKey(
  options?: Parameters<typeof client.v2.catalog.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/catalog/search', keyArgs] as const
}

export function getV2CatalogSearchQueryOptions(
  options?: Parameters<typeof client.v2.catalog.search.get>[0],
) {
  return {
    queryKey: getV2CatalogSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.catalog.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CatalogSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.catalog.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.catalog.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.catalog.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CatalogSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CatalogSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.catalog.search.get({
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

export function getV2ContributorsQueryKey(
  options: Parameters<typeof client.v2.contributors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/contributors', keyArgs] as const
}

export function getV2ContributorsQueryOptions(
  options: Parameters<typeof client.v2.contributors.get>[0],
) {
  return {
    queryKey: getV2ContributorsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.contributors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Contributors<
  TData = Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.contributors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ContributorsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.contributors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ContributorsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.contributors.get({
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

export function getV2ContributorsContributorIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
) {
  return ['v2', '/v2/contributors/{contributor_id}', toValue(params)] as const
}

export function getV2ContributorsContributorIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.contributors>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ContributorsContributorIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .contributors(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ContributorsContributorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ContributorsContributorIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.contributors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ContributorsContributorIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .contributors(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ContributorsContributorIdCollectionsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.contributors>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/contributors/{contributor_id}/collections', toValue(params), keyArgs] as const
}

export function getV2ContributorsContributorIdCollectionsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.contributors>['collections']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ContributorsContributorIdCollectionsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .contributors(toValue(params))
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ContributorsContributorIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ContributorsContributorIdCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.contributors>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2ContributorsContributorIdCollectionsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .contributors(toValue(params))
          .collections.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ContributorsContributorIdCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0]
  >,
) {
  return [
    'v2',
    '/v2/contributors/{contributor_id}/collections/{id}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getV2ContributorsContributorIdCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getV2ContributorsContributorIdCollectionsIdQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .contributors(toValue(params))
        .collections(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ContributorsContributorIdCollectionsId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ContributorsContributorIdCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2ContributorsContributorIdCollectionsIdQueryKey(params, params2),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .contributors(toValue(params))
          .collections(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ContributorsContributorIdCollectionsIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/contributors/{contributor_id}/collections/{id}/items',
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getV2ContributorsContributorIdCollectionsIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getV2ContributorsContributorIdCollectionsIdItemsQueryKey(params, params2, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .contributors(toValue(params))
        .collections(toValue(params2))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ContributorsContributorIdCollectionsIdItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.contributors>[0]>,
  params2: MaybeRefOrGetter<
    Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ContributorsContributorIdCollectionsIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2ContributorsContributorIdCollectionsIdItemsQueryKey(params, params2, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .contributors(toValue(params))
          .collections(toValue(params2))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2CvImagesMutationKey() {
  return ['v2', '/v2/cv/images', 'POST'] as const
}

export function getPostV2CvImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.cv.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.cv.images.post>[0]
      options?: Parameters<typeof client.v2.cv.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2CvImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.cv.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2CvImages<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.cv.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.cv.images.post>[0]
            options?: Parameters<typeof client.v2.cv.images.post>[1]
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
  const mutationDefaults = getPostV2CvImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2CvKeywordsQueryKey(options: Parameters<typeof client.v2.cv.keywords.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cv/keywords', keyArgs] as const
}

export function getV2CvKeywordsQueryOptions(
  options: Parameters<typeof client.v2.cv.keywords.get>[0],
) {
  return {
    queryKey: getV2CvKeywordsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.cv.keywords.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CvKeywords<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
          ReturnType<typeof getV2CvKeywordsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.keywords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CvKeywordsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.cv.keywords.get({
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

export function getV2CvSimilarImagesQueryKey(
  options: Parameters<typeof client.v2.cv.similar.images.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cv/similar/images', keyArgs] as const
}

export function getV2CvSimilarImagesQueryOptions(
  options: Parameters<typeof client.v2.cv.similar.images.get>[0],
) {
  return {
    queryKey: getV2CvSimilarImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.cv.similar.images.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CvSimilarImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CvSimilarImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.similar.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CvSimilarImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.cv.similar.images.get({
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

export function getV2CvSimilarVideosQueryKey(
  options: Parameters<typeof client.v2.cv.similar.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cv/similar/videos', keyArgs] as const
}

export function getV2CvSimilarVideosQueryOptions(
  options: Parameters<typeof client.v2.cv.similar.videos.get>[0],
) {
  return {
    queryKey: getV2CvSimilarVideosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.cv.similar.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2CvSimilarVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2CvSimilarVideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.similar.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2CvSimilarVideosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.cv.similar.videos.get({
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

export function getV2EditorialCategoriesQueryKey() {
  return ['v2', '/v2/editorial/categories'] as const
}

export function getV2EditorialCategoriesQueryOptions(
  options?: Parameters<typeof client.v2.editorial.categories.get>[0],
) {
  return {
    queryKey: getV2EditorialCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.categories.get({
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

export function getV2EditorialImagesCategoriesQueryKey() {
  return ['v2', '/v2/editorial/images/categories'] as const
}

export function getV2EditorialImagesCategoriesQueryOptions(
  options?: Parameters<typeof client.v2.editorial.images.categories.get>[0],
) {
  return {
    queryKey: getV2EditorialImagesCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.images.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.images.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialImagesCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.images.categories.get({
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

export function getV2EditorialImagesLicensesQueryKey(
  options?: Parameters<typeof client.v2.editorial.images.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/licenses', keyArgs] as const
}

export function getV2EditorialImagesLicensesQueryOptions(
  options?: Parameters<typeof client.v2.editorial.images.licenses.get>[0],
) {
  return {
    queryKey: getV2EditorialImagesLicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.images.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.images.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialImagesLicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.images.licenses.get({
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

export function getPostV2EditorialImagesLicensesMutationKey() {
  return ['v2', '/v2/editorial/images/licenses', 'POST'] as const
}

export function getPostV2EditorialImagesLicensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.licenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.images.licenses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.editorial.images.licenses.post>[0]
      options?: Parameters<typeof client.v2.editorial.images.licenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EditorialImagesLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.editorial.images.licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EditorialImagesLicenses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.licenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.licenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.editorial.images.licenses.post>[0]
            options?: Parameters<typeof client.v2.editorial.images.licenses.post>[1]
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
  const mutationDefaults = getPostV2EditorialImagesLicensesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EditorialImagesLivefeedsQueryKey(
  options: Parameters<typeof client.v2.editorial.images.livefeeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/livefeeds', keyArgs] as const
}

export function getV2EditorialImagesLivefeedsQueryOptions(
  options: Parameters<typeof client.v2.editorial.images.livefeeds.get>[0],
) {
  return {
    queryKey: getV2EditorialImagesLivefeedsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.images.livefeeds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesLivefeeds<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesLivefeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.livefeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialImagesLivefeedsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.images.livefeeds.get({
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

export function getV2EditorialImagesLivefeedsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/livefeeds/{id}', toValue(params), keyArgs] as const
}

export function getV2EditorialImagesLivefeedsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EditorialImagesLivefeedsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.images
        .livefeeds(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesLivefeedsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images.livefeeds>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesLivefeedsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EditorialImagesLivefeedsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.images
          .livefeeds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EditorialImagesLivefeedsIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/livefeeds/{id}/items', toValue(params), keyArgs] as const
}

export function getV2EditorialImagesLivefeedsIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EditorialImagesLivefeedsIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.images
        .livefeeds(toValue(params))
        .items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesLivefeedsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images.livefeeds>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesLivefeedsIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EditorialImagesLivefeedsIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.images
          .livefeeds(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EditorialImagesSearchQueryKey(
  options: Parameters<typeof client.v2.editorial.images.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/search', keyArgs] as const
}

export function getV2EditorialImagesSearchQueryOptions(
  options: Parameters<typeof client.v2.editorial.images.search.get>[0],
) {
  return {
    queryKey: getV2EditorialImagesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.images.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialImagesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.images.search.get({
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

export function getV2EditorialImagesUpdatedQueryKey(
  options: Parameters<typeof client.v2.editorial.images.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/updated', keyArgs] as const
}

export function getV2EditorialImagesUpdatedQueryOptions(
  options: Parameters<typeof client.v2.editorial.images.updated.get>[0],
) {
  return {
    queryKey: getV2EditorialImagesUpdatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.images.updated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesUpdatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialImagesUpdatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.images.updated.get({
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

export function getV2EditorialImagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/{id}', toValue(params), keyArgs] as const
}

export function getV2EditorialImagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EditorialImagesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial
        .images(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.images>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialImagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EditorialImagesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2EditorialLicensesMutationKey() {
  return ['v2', '/v2/editorial/licenses', 'POST'] as const
}

export function getPostV2EditorialLicensesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.editorial.licenses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.editorial.licenses.post>[0]
      options?: Parameters<typeof client.v2.editorial.licenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EditorialLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.editorial.licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EditorialLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.licenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.editorial.licenses.post>[0]
            options?: Parameters<typeof client.v2.editorial.licenses.post>[1]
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
  const mutationDefaults = getPostV2EditorialLicensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EditorialLivefeedsQueryKey(
  options: Parameters<typeof client.v2.editorial.livefeeds.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/livefeeds', keyArgs] as const
}

export function getV2EditorialLivefeedsQueryOptions(
  options: Parameters<typeof client.v2.editorial.livefeeds.get>[0],
) {
  return {
    queryKey: getV2EditorialLivefeedsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.livefeeds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialLivefeeds<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialLivefeedsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.livefeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialLivefeedsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.livefeeds.get({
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

export function getV2EditorialLivefeedsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/livefeeds/{id}', toValue(params), keyArgs] as const
}

export function getV2EditorialLivefeedsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EditorialLivefeedsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial
        .livefeeds(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialLivefeedsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.livefeeds>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialLivefeedsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EditorialLivefeedsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial
          .livefeeds(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EditorialLivefeedsIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/livefeeds/{id}/items', toValue(params), keyArgs] as const
}

export function getV2EditorialLivefeedsIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.livefeeds>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EditorialLivefeedsIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial
        .livefeeds(toValue(params))
        .items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialLivefeedsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.livefeeds>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialLivefeedsIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EditorialLivefeedsIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial
          .livefeeds(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EditorialSearchQueryKey(
  options: Parameters<typeof client.v2.editorial.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/search', keyArgs] as const
}

export function getV2EditorialSearchQueryOptions(
  options: Parameters<typeof client.v2.editorial.search.get>[0],
) {
  return {
    queryKey: getV2EditorialSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.search.get({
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

export function getV2EditorialUpdatedQueryKey(
  options: Parameters<typeof client.v2.editorial.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/updated', keyArgs] as const
}

export function getV2EditorialUpdatedQueryOptions(
  options: Parameters<typeof client.v2.editorial.updated.get>[0],
) {
  return {
    queryKey: getV2EditorialUpdatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.updated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.updated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.updated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.updated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialUpdatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialUpdatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.updated.get({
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

export function getV2EditorialVideosCategoriesQueryKey() {
  return ['v2', '/v2/editorial/videos/categories'] as const
}

export function getV2EditorialVideosCategoriesQueryOptions(
  options?: Parameters<typeof client.v2.editorial.videos.categories.get>[0],
) {
  return {
    queryKey: getV2EditorialVideosCategoriesQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.videos.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialVideosCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialVideosCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.videos.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialVideosCategoriesQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.videos.categories.get({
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

export function getV2EditorialVideosLicensesQueryKey(
  options?: Parameters<typeof client.v2.editorial.videos.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/videos/licenses', keyArgs] as const
}

export function getV2EditorialVideosLicensesQueryOptions(
  options?: Parameters<typeof client.v2.editorial.videos.licenses.get>[0],
) {
  return {
    queryKey: getV2EditorialVideosLicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.videos.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialVideosLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialVideosLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.videos.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialVideosLicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.videos.licenses.get({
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

export function getPostV2EditorialVideosLicensesMutationKey() {
  return ['v2', '/v2/editorial/videos/licenses', 'POST'] as const
}

export function getPostV2EditorialVideosLicensesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.editorial.videos.licenses.post>[0]
      options?: Parameters<typeof client.v2.editorial.videos.licenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2EditorialVideosLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.editorial.videos.licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2EditorialVideosLicenses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.editorial.videos.licenses.post>[0]
            options?: Parameters<typeof client.v2.editorial.videos.licenses.post>[1]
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
  const mutationDefaults = getPostV2EditorialVideosLicensesMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2EditorialVideosSearchQueryKey(
  options: Parameters<typeof client.v2.editorial.videos.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/videos/search', keyArgs] as const
}

export function getV2EditorialVideosSearchQueryOptions(
  options: Parameters<typeof client.v2.editorial.videos.search.get>[0],
) {
  return {
    queryKey: getV2EditorialVideosSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial.videos.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialVideosSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialVideosSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2EditorialVideosSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial.videos.search.get({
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

export function getV2EditorialVideosIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.videos>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.videos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/videos/{id}', toValue(params), keyArgs] as const
}

export function getV2EditorialVideosIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.videos>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial.videos>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EditorialVideosIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.editorial
        .videos(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialVideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial.videos>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialVideosIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EditorialVideosIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.editorial
          .videos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2EditorialIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/{id}', toValue(params), keyArgs] as const
}

export function getV2EditorialIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial>[0]>,
  options: Parameters<ReturnType<typeof client.v2.editorial>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2EditorialIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .editorial(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2EditorialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.editorial>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2EditorialIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2EditorialIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .editorial(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ImagesQueryKey(options: Parameters<typeof client.v2.images.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images', keyArgs] as const
}

export function getV2ImagesQueryOptions(options: Parameters<typeof client.v2.images.get>[0]) {
  return {
    queryKey: getV2ImagesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Images<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ImagesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.get({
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

export function getPostV2ImagesMutationKey() {
  return ['v2', '/v2/images', 'POST'] as const
}

export function getPostV2ImagesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.images.post>[0]
      options?: Parameters<typeof client.v2.images.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ImagesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2Images<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.images.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.images.post>[0]
            options?: Parameters<typeof client.v2.images.post>[1]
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
  const mutationDefaults = getPostV2ImagesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ImagesCategoriesQueryKey(
  options?: Parameters<typeof client.v2.images.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/categories', keyArgs] as const
}

export function getV2ImagesCategoriesQueryOptions(
  options?: Parameters<typeof client.v2.images.categories.get>[0],
) {
  return {
    queryKey: getV2ImagesCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.images.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.categories.get({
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

export function getV2ImagesCollectionsQueryKey(
  options?: Parameters<typeof client.v2.images.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections', keyArgs] as const
}

export function getV2ImagesCollectionsQueryOptions(
  options?: Parameters<typeof client.v2.images.collections.get>[0],
) {
  return {
    queryKey: getV2ImagesCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.images.collections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.collections.get({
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

export function getPostV2ImagesCollectionsMutationKey() {
  return ['v2', '/v2/images/collections', 'POST'] as const
}

export function getPostV2ImagesCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.images.collections.post>[0]
      options?: Parameters<typeof client.v2.images.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ImagesCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ImagesCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.collections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.images.collections.post>[0]
            options?: Parameters<typeof client.v2.images.collections.post>[1]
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
  const mutationDefaults = getPostV2ImagesCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ImagesCollectionsFeaturedQueryKey(
  options?: Parameters<typeof client.v2.images.collections.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/featured', keyArgs] as const
}

export function getV2ImagesCollectionsFeaturedQueryOptions(
  options?: Parameters<typeof client.v2.images.collections.featured.get>[0],
) {
  return {
    queryKey: getV2ImagesCollectionsFeaturedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.collections.featured.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesCollectionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesCollectionsFeaturedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.collections.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesCollectionsFeaturedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.collections.featured.get({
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

export function getV2ImagesCollectionsFeaturedIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/featured/{id}', toValue(params), keyArgs] as const
}

export function getV2ImagesCollectionsFeaturedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ImagesCollectionsFeaturedIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.collections
        .featured(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesCollectionsFeaturedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections.featured>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesCollectionsFeaturedIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ImagesCollectionsFeaturedIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.collections
          .featured(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ImagesCollectionsFeaturedIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/featured/{id}/items', toValue(params), keyArgs] as const
}

export function getV2ImagesCollectionsFeaturedIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ImagesCollectionsFeaturedIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.collections
        .featured(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesCollectionsFeaturedIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections.featured>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesCollectionsFeaturedIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.images.collections.featured>['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2ImagesCollectionsFeaturedIdItemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.collections
          .featured(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ImagesCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/{id}', toValue(params), keyArgs] as const
}

export function getV2ImagesCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ImagesCollectionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ImagesCollectionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ImagesCollectionsIdMutationKey() {
  return ['v2', '/v2/images/collections/{id}', 'POST'] as const
}

export function getPostV2ImagesCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.images.collections>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.images.collections>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ImagesCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images
        .collections(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ImagesCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.images.collections>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.images.collections>['post']>[1]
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
  const mutationDefaults = getPostV2ImagesCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2ImagesCollectionsIdMutationKey() {
  return ['v2', '/v2/images/collections/{id}', 'DELETE'] as const
}

export function getDeleteV2ImagesCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.images.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.images.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ImagesCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images
        .collections(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ImagesCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.images.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.images.collections>['delete']>[1]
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
  const mutationDefaults = getDeleteV2ImagesCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2ImagesCollectionsIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/{id}/items', toValue(params), keyArgs] as const
}

export function getV2ImagesCollectionsIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ImagesCollectionsIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images
        .collections(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesCollectionsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesCollectionsIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ImagesCollectionsIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images
          .collections(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2ImagesCollectionsIdItemsMutationKey() {
  return ['v2', '/v2/images/collections/{id}/items', 'POST'] as const
}

export function getPostV2ImagesCollectionsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.images.collections>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ImagesCollectionsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images
        .collections(toValue(params))
        .items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ImagesCollectionsIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.images.collections>['items']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.images.collections>['items']['post']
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
  const mutationDefaults = getPostV2ImagesCollectionsIdItemsMutationOptions<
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

export function getDeleteV2ImagesCollectionsIdItemsMutationKey() {
  return ['v2', '/v2/images/collections/{id}/items', 'DELETE'] as const
}

export function getDeleteV2ImagesCollectionsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.images.collections>['items']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2ImagesCollectionsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images
        .collections(toValue(params))
        .items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2ImagesCollectionsIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.images.collections>['items']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.images.collections>['items']['delete']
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
  const mutationDefaults = getDeleteV2ImagesCollectionsIdItemsMutationOptions<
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

export function getV2ImagesLicensesQueryKey(
  options?: Parameters<typeof client.v2.images.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/licenses', keyArgs] as const
}

export function getV2ImagesLicensesQueryOptions(
  options?: Parameters<typeof client.v2.images.licenses.get>[0],
) {
  return {
    queryKey: getV2ImagesLicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.licenses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.images.licenses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesLicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.licenses.get({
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

export function getPostV2ImagesLicensesMutationKey() {
  return ['v2', '/v2/images/licenses', 'POST'] as const
}

export function getPostV2ImagesLicensesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.licenses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.images.licenses.post>[0]
      options?: Parameters<typeof client.v2.images.licenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ImagesLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images.licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ImagesLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.licenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.images.licenses.post>[0]
            options?: Parameters<typeof client.v2.images.licenses.post>[1]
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
  const mutationDefaults = getPostV2ImagesLicensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2ImagesLicensesIdDownloadsMutationKey() {
  return ['v2', '/v2/images/licenses/{id}/downloads', 'POST'] as const
}

export function getPostV2ImagesLicensesIdDownloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.images.licenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.licenses>['downloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.images.licenses>['downloads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.images.licenses>['downloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ImagesLicensesIdDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images
        .licenses(toValue(params))
        .downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ImagesLicensesIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images.licenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images.licenses>['downloads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.images.licenses>['downloads']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.images.licenses>['downloads']['post']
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
  const mutationDefaults = getPostV2ImagesLicensesIdDownloadsMutationOptions<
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

export function getV2ImagesRecommendationsQueryKey(
  options: Parameters<typeof client.v2.images.recommendations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/recommendations', keyArgs] as const
}

export function getV2ImagesRecommendationsQueryOptions(
  options: Parameters<typeof client.v2.images.recommendations.get>[0],
) {
  return {
    queryKey: getV2ImagesRecommendationsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.recommendations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesRecommendations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.recommendations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesRecommendationsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesRecommendationsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.recommendations.get({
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

export function getV2ImagesSearchQueryKey(
  options?: Parameters<typeof client.v2.images.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/search', keyArgs] as const
}

export function getV2ImagesSearchQueryOptions(
  options?: Parameters<typeof client.v2.images.search.get>[0],
) {
  return {
    queryKey: getV2ImagesSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
          ReturnType<typeof getV2ImagesSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.search.get({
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

export function getV2ImagesSearchSuggestionsQueryKey(
  options: Parameters<typeof client.v2.images.search.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/search/suggestions', keyArgs] as const
}

export function getV2ImagesSearchSuggestionsQueryOptions(
  options: Parameters<typeof client.v2.images.search.suggestions.get>[0],
) {
  return {
    queryKey: getV2ImagesSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.search.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesSearchSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesSearchSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.search.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesSearchSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.search.suggestions.get({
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

export function getPostV2ImagesSearchSuggestionsMutationKey() {
  return ['v2', '/v2/images/search/suggestions', 'POST'] as const
}

export function getPostV2ImagesSearchSuggestionsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.images.search.suggestions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.images.search.suggestions.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.v2.images.search.suggestions.post>[0]
      options?: Parameters<typeof client.v2.images.search.suggestions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2ImagesSearchSuggestionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.images.search.suggestions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2ImagesSearchSuggestions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.images.search.suggestions.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.search.suggestions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.images.search.suggestions.post>[0]
            options?: Parameters<typeof client.v2.images.search.suggestions.post>[1]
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
  const mutationDefaults = getPostV2ImagesSearchSuggestionsMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2ImagesUpdatedQueryKey(
  options?: Parameters<typeof client.v2.images.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/updated', keyArgs] as const
}

export function getV2ImagesUpdatedQueryOptions(
  options?: Parameters<typeof client.v2.images.updated.get>[0],
) {
  return {
    queryKey: getV2ImagesUpdatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.images.updated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.updated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.images.updated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.images.updated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesUpdatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2ImagesUpdatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.images.updated.get({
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

export function getV2ImagesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/{id}', toValue(params), keyArgs] as const
}

export function getV2ImagesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ImagesIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .images(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ImagesIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .images(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2ImagesIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/{id}/similar', toValue(params), keyArgs] as const
}

export function getV2ImagesIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.images>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2ImagesIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .images(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2ImagesIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.images>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2ImagesIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2ImagesIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .images(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2OauthAccessTokenMutationKey() {
  return ['v2', '/v2/oauth/access_token', 'POST'] as const
}

export function getPostV2OauthAccessTokenMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.oauth.access_token.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.oauth.access_token.post>[0]
      options?: Parameters<typeof client.v2.oauth.access_token.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2OauthAccessTokenMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.oauth.access_token.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2OauthAccessToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.access_token.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.oauth.access_token.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.oauth.access_token.post>[0]
            options?: Parameters<typeof client.v2.oauth.access_token.post>[1]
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
  const mutationDefaults = getPostV2OauthAccessTokenMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2OauthAuthorizeQueryKey(
  options: Parameters<typeof client.v2.oauth.authorize.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/oauth/authorize', keyArgs] as const
}

export function getV2OauthAuthorizeQueryOptions(
  options: Parameters<typeof client.v2.oauth.authorize.get>[0],
) {
  return {
    queryKey: getV2OauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2OauthAuthorize<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2OauthAuthorizeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2OauthAuthorizeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.oauth.authorize.get({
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

export function getV2SfxQueryKey(options: Parameters<typeof client.v2.sfx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sfx', keyArgs] as const
}

export function getV2SfxQueryOptions(options: Parameters<typeof client.v2.sfx.get>[0]) {
  return {
    queryKey: getV2SfxQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.sfx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Sfx<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SfxQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.sfx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SfxQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.sfx.get({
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

export function getV2SfxLicensesQueryKey(
  options?: Parameters<typeof client.v2.sfx.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sfx/licenses', keyArgs] as const
}

export function getV2SfxLicensesQueryOptions(
  options?: Parameters<typeof client.v2.sfx.licenses.get>[0],
) {
  return {
    queryKey: getV2SfxLicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.sfx.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SfxLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SfxLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sfx.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SfxLicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.sfx.licenses.get({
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

export function getPostV2SfxLicensesMutationKey() {
  return ['v2', '/v2/sfx/licenses', 'POST'] as const
}

export function getPostV2SfxLicensesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.sfx.licenses.post>[0]
      options?: Parameters<typeof client.v2.sfx.licenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SfxLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sfx.licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SfxLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v2.sfx.licenses.post>[0]
            options?: Parameters<typeof client.v2.sfx.licenses.post>[1]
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
  const mutationDefaults = getPostV2SfxLicensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2SfxLicensesIdDownloadsMutationKey() {
  return ['v2', '/v2/sfx/licenses/{id}/downloads', 'POST'] as const
}

export function getPostV2SfxLicensesIdDownloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.sfx.licenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2SfxLicensesIdDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.sfx
        .licenses(toValue(params))
        .downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2SfxLicensesIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sfx.licenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.sfx.licenses>['downloads']['post']>[1]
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
  const mutationDefaults = getPostV2SfxLicensesIdDownloadsMutationOptions<TError, TOnMutateResult>(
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

export function getV2SfxSearchQueryKey(options?: Parameters<typeof client.v2.sfx.search.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sfx/search', keyArgs] as const
}

export function getV2SfxSearchQueryOptions(
  options?: Parameters<typeof client.v2.sfx.search.get>[0],
) {
  return {
    queryKey: getV2SfxSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.sfx.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2SfxSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
          ReturnType<typeof getV2SfxSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sfx.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2SfxSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.sfx.search.get({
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

export function getV2SfxIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sfx>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.sfx>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sfx/{id}', toValue(params), keyArgs] as const
}

export function getV2SfxIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sfx>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.sfx>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2SfxIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .sfx(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2SfxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.sfx>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2SfxIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sfx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2SfxIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .sfx(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2TestQueryKey(options?: Parameters<typeof client.v2.test.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/test', keyArgs] as const
}

export function getV2TestQueryOptions(options?: Parameters<typeof client.v2.test.get>[0]) {
  return {
    queryKey: getV2TestQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Test<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TestQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TestQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.test.get({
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

export function getV2TestValidateQueryKey(
  options: Parameters<typeof client.v2.test.validate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/test/validate', keyArgs] as const
}

export function getV2TestValidateQueryOptions(
  options: Parameters<typeof client.v2.test.validate.get>[0],
) {
  return {
    queryKey: getV2TestValidateQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.test.validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2TestValidate<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
          ReturnType<typeof getV2TestValidateQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.test.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2TestValidateQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.test.validate.get({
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

export function getV2UserAccessTokenQueryKey() {
  return ['v2', '/v2/user/access_token'] as const
}

export function getV2UserAccessTokenQueryOptions(
  options?: Parameters<typeof client.v2.user.access_token.get>[0],
) {
  return {
    queryKey: getV2UserAccessTokenQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.user.access_token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2UserAccessToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.access_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.access_token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.user.access_token.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.user.access_token.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2UserAccessTokenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.access_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2UserAccessTokenQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.user.access_token.get({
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

export function getV2UserSubscriptionsQueryKey() {
  return ['v2', '/v2/user/subscriptions'] as const
}

export function getV2UserSubscriptionsQueryOptions(
  options?: Parameters<typeof client.v2.user.subscriptions.get>[0],
) {
  return {
    queryKey: getV2UserSubscriptionsQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.user.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2UserSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2UserSubscriptionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2UserSubscriptionsQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.user.subscriptions.get({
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

export function getV2VideosQueryKey(options: Parameters<typeof client.v2.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos', keyArgs] as const
}

export function getV2VideosQueryOptions(options: Parameters<typeof client.v2.videos.get>[0]) {
  return {
    queryKey: getV2VideosQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2Videos<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
          ReturnType<typeof getV2VideosQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.get({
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

export function getV2VideosCategoriesQueryKey(
  options?: Parameters<typeof client.v2.videos.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/categories', keyArgs] as const
}

export function getV2VideosCategoriesQueryOptions(
  options?: Parameters<typeof client.v2.videos.categories.get>[0],
) {
  return {
    queryKey: getV2VideosCategoriesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.categories.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.categories.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosCategoriesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosCategoriesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.categories.get({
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

export function getV2VideosCollectionsQueryKey(
  options?: Parameters<typeof client.v2.videos.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections', keyArgs] as const
}

export function getV2VideosCollectionsQueryOptions(
  options?: Parameters<typeof client.v2.videos.collections.get>[0],
) {
  return {
    queryKey: getV2VideosCollectionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.collections.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.collections.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosCollectionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosCollectionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.collections.get({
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

export function getPostV2VideosCollectionsMutationKey() {
  return ['v2', '/v2/videos/collections', 'POST'] as const
}

export function getPostV2VideosCollectionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.collections.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.videos.collections.post>[0]
      options?: Parameters<typeof client.v2.videos.collections.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VideosCollectionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.videos.collections.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VideosCollections<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.collections.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.collections.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.videos.collections.post>[0]
            options?: Parameters<typeof client.v2.videos.collections.post>[1]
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
  const mutationDefaults = getPostV2VideosCollectionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV2VideosCollectionsFeaturedQueryKey(
  options?: Parameters<typeof client.v2.videos.collections.featured.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/featured', keyArgs] as const
}

export function getV2VideosCollectionsFeaturedQueryOptions(
  options?: Parameters<typeof client.v2.videos.collections.featured.get>[0],
) {
  return {
    queryKey: getV2VideosCollectionsFeaturedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.collections.featured.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosCollectionsFeatured<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosCollectionsFeaturedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.collections.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosCollectionsFeaturedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.collections.featured.get({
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

export function getV2VideosCollectionsFeaturedIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/featured/{id}', toValue(params), keyArgs] as const
}

export function getV2VideosCollectionsFeaturedIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2VideosCollectionsFeaturedIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.collections
        .featured(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosCollectionsFeaturedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections.featured>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosCollectionsFeaturedIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2VideosCollectionsFeaturedIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.collections
          .featured(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2VideosCollectionsFeaturedIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/featured/{id}/items', toValue(params), keyArgs] as const
}

export function getV2VideosCollectionsFeaturedIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections.featured>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2VideosCollectionsFeaturedIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.collections
        .featured(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosCollectionsFeaturedIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>
    >['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections.featured>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosCollectionsFeaturedIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<typeof client.v2.videos.collections.featured>['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getV2VideosCollectionsFeaturedIdItemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.collections
          .featured(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2VideosCollectionsIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/{id}', toValue(params), keyArgs] as const
}

export function getV2VideosCollectionsIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2VideosCollectionsIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos
        .collections(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosCollectionsIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2VideosCollectionsIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos
          .collections(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2VideosCollectionsIdMutationKey() {
  return ['v2', '/v2/videos/collections/{id}', 'POST'] as const
}

export function getPostV2VideosCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.videos.collections>['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.videos.collections>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VideosCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.videos
        .collections(toValue(params))
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VideosCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.videos.collections>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.videos.collections>['post']>[1]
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
  const mutationDefaults = getPostV2VideosCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getDeleteV2VideosCollectionsIdMutationKey() {
  return ['v2', '/v2/videos/collections/{id}', 'DELETE'] as const
}

export function getDeleteV2VideosCollectionsIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.videos.collections>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.videos.collections>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2VideosCollectionsIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.videos
        .collections(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2VideosCollectionsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.videos.collections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.videos.collections>['delete']>[1]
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
  const mutationDefaults = getDeleteV2VideosCollectionsIdMutationOptions<TError, TOnMutateResult>(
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

export function getV2VideosCollectionsIdItemsQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/{id}/items', toValue(params), keyArgs] as const
}

export function getV2VideosCollectionsIdItemsQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2VideosCollectionsIdItemsQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos
        .collections(toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosCollectionsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosCollectionsIdItemsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2VideosCollectionsIdItemsQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos
          .collections(toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostV2VideosCollectionsIdItemsMutationKey() {
  return ['v2', '/v2/videos/collections/{id}/items', 'POST'] as const
}

export function getPostV2VideosCollectionsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VideosCollectionsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.videos
        .collections(toValue(params))
        .items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VideosCollectionsIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.videos.collections>['items']['post']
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
  const mutationDefaults = getPostV2VideosCollectionsIdItemsMutationOptions<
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

export function getDeleteV2VideosCollectionsIdItemsMutationKey() {
  return ['v2', '/v2/videos/collections/{id}/items', 'DELETE'] as const
}

export function getDeleteV2VideosCollectionsIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV2VideosCollectionsIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.videos
        .collections(toValue(params))
        .items.delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteV2VideosCollectionsIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['delete']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.collections>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.videos.collections>['items']['delete']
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
  const mutationDefaults = getDeleteV2VideosCollectionsIdItemsMutationOptions<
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

export function getV2VideosLicensesQueryKey(
  options?: Parameters<typeof client.v2.videos.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/licenses', keyArgs] as const
}

export function getV2VideosLicensesQueryOptions(
  options?: Parameters<typeof client.v2.videos.licenses.get>[0],
) {
  return {
    queryKey: getV2VideosLicensesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.licenses.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.licenses.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosLicensesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosLicensesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.licenses.get({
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

export function getPostV2VideosLicensesMutationKey() {
  return ['v2', '/v2/videos/licenses', 'POST'] as const
}

export function getPostV2VideosLicensesMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.licenses.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v2.videos.licenses.post>[0]
      options?: Parameters<typeof client.v2.videos.licenses.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VideosLicensesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.videos.licenses.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VideosLicenses<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.licenses.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.licenses.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.v2.videos.licenses.post>[0]
            options?: Parameters<typeof client.v2.videos.licenses.post>[1]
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
  const mutationDefaults = getPostV2VideosLicensesMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostV2VideosLicensesIdDownloadsMutationKey() {
  return ['v2', '/v2/videos/licenses/{id}/downloads', 'POST'] as const
}

export function getPostV2VideosLicensesIdDownloadsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.licenses>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.licenses>['downloads']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v2.videos.licenses>['downloads']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v2.videos.licenses>['downloads']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV2VideosLicensesIdDownloadsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v2.videos
        .licenses(toValue(params))
        .downloads.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV2VideosLicensesIdDownloads<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.licenses>['downloads']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos.licenses>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos.licenses>['downloads']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v2.videos.licenses>['downloads']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.videos.licenses>['downloads']['post']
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
  const mutationDefaults = getPostV2VideosLicensesIdDownloadsMutationOptions<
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

export function getV2VideosSearchQueryKey(
  options?: Parameters<typeof client.v2.videos.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/search', keyArgs] as const
}

export function getV2VideosSearchQueryOptions(
  options?: Parameters<typeof client.v2.videos.search.get>[0],
) {
  return {
    queryKey: getV2VideosSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
          ReturnType<typeof getV2VideosSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.search.get({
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

export function getV2VideosSearchSuggestionsQueryKey(
  options: Parameters<typeof client.v2.videos.search.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/search/suggestions', keyArgs] as const
}

export function getV2VideosSearchSuggestionsQueryOptions(
  options: Parameters<typeof client.v2.videos.search.suggestions.get>[0],
) {
  return {
    queryKey: getV2VideosSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.search.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosSearchSuggestions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosSearchSuggestionsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.videos.search.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosSearchSuggestionsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.search.suggestions.get({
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

export function getV2VideosUpdatedQueryKey(
  options?: Parameters<typeof client.v2.videos.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/updated', keyArgs] as const
}

export function getV2VideosUpdatedQueryOptions(
  options?: Parameters<typeof client.v2.videos.updated.get>[0],
) {
  return {
    queryKey: getV2VideosUpdatedQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2.videos.updated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.updated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.updated.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.v2.videos.updated.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosUpdatedQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV2VideosUpdatedQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2.videos.updated.get({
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

export function getV2VideosIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/{id}', toValue(params), keyArgs] as const
}

export function getV2VideosIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos>['get']>[0],
) {
  return {
    queryKey: computed(() => getV2VideosIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .videos(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2VideosIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .videos(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV2VideosIdSimilarQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/{id}/similar', toValue(params), keyArgs] as const
}

export function getV2VideosIdSimilarQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos>[0]>,
  options?: Parameters<ReturnType<typeof client.v2.videos>['similar']['get']>[0],
) {
  return {
    queryKey: computed(() => getV2VideosIdSimilarQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v2
        .videos(toValue(params))
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV2VideosIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v2.videos>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV2VideosIdSimilarQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV2VideosIdSimilarQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v2
          .videos(toValue(params))
          .similar.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
