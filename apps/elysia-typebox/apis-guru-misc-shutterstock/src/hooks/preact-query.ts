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

export function getV2Key() {
  return ['v2'] as const
}

export function getV2AiAudioDescriptorsQueryKey(
  options?: Parameters<typeof client.v2.ai.audio.descriptors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ai/audio/descriptors', keyArgs] as const
}

export function getV2AiAudioDescriptorsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.ai.audio.descriptors.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AiAudioDescriptorsQueryKey>
  >({
    queryKey: getV2AiAudioDescriptorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.ai.audio.descriptors.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AiAudioDescriptorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.ai.audio.descriptors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AiAudioDescriptorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AiAudioDescriptors<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.ai.audio.descriptors.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AiAudioDescriptorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.ai.audio.descriptors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AiAudioDescriptorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AiAudioInstrumentsQueryKey(
  options?: Parameters<typeof client.v2.ai.audio.instruments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ai/audio/instruments', keyArgs] as const
}

export function getV2AiAudioInstrumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.ai.audio.instruments.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AiAudioInstrumentsQueryKey>
  >({
    queryKey: getV2AiAudioInstrumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.ai.audio.instruments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AiAudioInstrumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.ai.audio.instruments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AiAudioInstrumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AiAudioInstruments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.ai.audio.instruments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AiAudioInstrumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.ai.audio.instruments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AiAudioInstrumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AiAudioRendersQueryKey(
  options: Parameters<typeof client.v2.ai.audio.renders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/ai/audio/renders', keyArgs] as const
}

export function getV2AiAudioRendersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>['error'], null>,
>(options: Parameters<typeof client.v2.ai.audio.renders.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AiAudioRendersQueryKey>
  >({
    queryKey: getV2AiAudioRendersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.ai.audio.renders.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AiAudioRendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.ai.audio.renders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2AiAudioRendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AiAudioRenders<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.ai.audio.renders.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AiAudioRendersQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.ai.audio.renders.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2AiAudioRendersQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getV2AudioQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.get>>['error'], null>,
>(options: Parameters<typeof client.v2.audio.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioQueryKey>
  >({
    queryKey: getV2AudioQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Audio<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.audio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2AudioQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Audio<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.audio.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2AudioQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AudioCollectionsQueryKey(
  options?: Parameters<typeof client.v2.audio.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/collections', keyArgs] as const
}

export function getV2AudioCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.audio.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioCollectionsQueryKey>
  >({
    queryKey: getV2AudioCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.audio.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.audio.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/collections/{id}', params, keyArgs] as const
}

export function getV2AudioCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioCollectionsIdQueryKey>
  >({
    queryKey: getV2AudioCollectionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioCollectionsIdQueryKey>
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
      ...getV2AudioCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AudioCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.audio.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AudioCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.audio.collections>[0]) {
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
      const { data, error } = await client.v2.audio.collections(params).post(body, options)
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.audio.collections>[0]) {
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
      const { data, error } = await client.v2.audio.collections(params).delete(body, options)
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/collections/{id}/items', params, keyArgs] as const
}

export function getV2AudioCollectionsIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioCollectionsIdItemsQueryKey>
  >({
    queryKey: getV2AudioCollectionsIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio
        .collections(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioCollectionsIdItemsQueryKey>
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
      ...getV2AudioCollectionsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2AudioCollectionsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.audio.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioCollectionsIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.audio.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2AudioCollectionsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.audio.collections>[0]) {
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
      const { data, error } = await client.v2.audio.collections(params).items.post(body, options)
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.audio.collections>[0]) {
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
      const { data, error } = await client.v2.audio.collections(params).items.delete(body, options)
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
  params: Parameters<typeof client.v2.audio.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getV2AudioGenresQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.genres.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.audio.genres.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioGenresQueryKey>
  >({
    queryKey: getV2AudioGenresQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.genres.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2AudioGenres<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioGenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioGenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioGenres<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.genres.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.genres.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioGenresQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.genres.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioGenresQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AudioInstrumentsQueryKey(
  options?: Parameters<typeof client.v2.audio.instruments.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/instruments', keyArgs] as const
}

export function getV2AudioInstrumentsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.instruments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.instruments.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.audio.instruments.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.instruments.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioInstrumentsQueryKey>
  >({
    queryKey: getV2AudioInstrumentsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.instruments.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.audio.instruments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioInstrumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.instruments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioInstrumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioInstruments<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.instruments.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.instruments.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.audio.instruments.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioInstrumentsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.instruments.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioInstrumentsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AudioLicensesQueryKey(
  options?: Parameters<typeof client.v2.audio.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/licenses', keyArgs] as const
}

export function getV2AudioLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.audio.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioLicensesQueryKey>
  >({
    queryKey: getV2AudioLicensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.audio.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.licenses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.audio.licenses.post>[0]
          options?: Parameters<typeof client.v2.audio.licenses.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.v2.audio.licenses>[0]) {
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
      const { data, error } = await client.v2.audio.licenses(params).downloads.post(body, options)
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
  params: Parameters<typeof client.v2.audio.licenses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getV2AudioMoodsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.moods.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.audio.moods.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioMoodsQueryKey>
  >({
    queryKey: getV2AudioMoodsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.moods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2AudioMoods<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.moods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioMoodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.moods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioMoodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioMoods<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.moods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.moods.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioMoodsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.moods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioMoodsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AudioSearchQueryKey(
  options?: Parameters<typeof client.v2.audio.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/search', keyArgs] as const
}

export function getV2AudioSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.search.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.audio.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioSearchQueryKey>
  >({
    queryKey: getV2AudioSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.audio.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2AudioSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.audio.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.audio.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2AudioIdQueryKey(
  params: Parameters<typeof client.v2.audio>[0],
  options?: Parameters<ReturnType<typeof client.v2.audio>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/audio/{id}', params, keyArgs] as const
}

export function getV2AudioIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.audio>[0],
  options?: Parameters<ReturnType<typeof client.v2.audio>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2AudioIdQueryKey>
  >({
    queryKey: getV2AudioIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .audio(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2AudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.audio>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.audio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2AudioIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2AudioId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.audio>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.audio>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2AudioIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.audio>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2AudioIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function getV2CatalogCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.catalog.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.catalog.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CatalogCollectionsQueryKey>
  >({
    queryKey: getV2CatalogCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.catalog.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.catalog.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CatalogCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CatalogCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.catalog.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.catalog.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CatalogCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v2.catalog.collections>[0]) {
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
      const { data, error } = await client.v2.catalog.collections(params).delete(body, options)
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
  params: Parameters<typeof client.v2.catalog.collections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.catalog.collections>[0]) {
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
      const { data, error } = await client.v2.catalog.collections(params).patch(body, options)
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
  params: Parameters<typeof client.v2.catalog.collections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.catalog.collections>[0]) {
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
      const { data, error } = await client.v2.catalog.collections(params).items.post(body, options)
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
  params: Parameters<typeof client.v2.catalog.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.v2.catalog.collections>[0]) {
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
        .collections(params)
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
  params: Parameters<typeof client.v2.catalog.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.catalog.collections>['items']['delete']>>,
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

export function getV2CatalogSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.catalog.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.search.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.catalog.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.catalog.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CatalogSearchQueryKey>
  >({
    queryKey: getV2CatalogSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.catalog.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2CatalogSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CatalogSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.catalog.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.catalog.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.catalog.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CatalogSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.catalog.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2CatalogSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ContributorsQueryKey(
  options: Parameters<typeof client.v2.contributors.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/contributors', keyArgs] as const
}

export function getV2ContributorsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.contributors.get>>['error'], null>,
>(options: Parameters<typeof client.v2.contributors.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ContributorsQueryKey>
  >({
    queryKey: getV2ContributorsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.contributors.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Contributors<
  TData = Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.contributors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.contributors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ContributorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Contributors<
  TData = Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.contributors.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.contributors.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.contributors.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ContributorsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ContributorsContributorIdQueryKey(
  params: Parameters<typeof client.v2.contributors>[0],
) {
  return ['v2', '/v2/contributors/{contributor_id}', params] as const
}

export function getV2ContributorsContributorIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.contributors>[0],
  options?: Parameters<ReturnType<typeof client.v2.contributors>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ContributorsContributorIdQueryKey>
  >({
    queryKey: getV2ContributorsContributorIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .contributors(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.contributors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsContributorIdQueryKey>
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
      ...getV2ContributorsContributorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ContributorsContributorId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.contributors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsContributorIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.contributors>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ContributorsContributorIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ContributorsContributorIdCollectionsQueryKey(
  params: Parameters<typeof client.v2.contributors>[0],
  options?: Parameters<ReturnType<typeof client.v2.contributors>['collections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/contributors/{contributor_id}/collections', params, keyArgs] as const
}

export function getV2ContributorsContributorIdCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.contributors>[0],
  options?: Parameters<ReturnType<typeof client.v2.contributors>['collections']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ContributorsContributorIdCollectionsQueryKey>
  >({
    queryKey: getV2ContributorsContributorIdCollectionsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .contributors(params)
        .collections.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.contributors>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsContributorIdCollectionsQueryKey>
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
      ...getV2ContributorsContributorIdCollectionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ContributorsContributorIdCollections<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.contributors>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.contributors>['collections']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsContributorIdCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.contributors>['collections']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ContributorsContributorIdCollectionsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ContributorsContributorIdCollectionsIdQueryKey(
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
) {
  return ['v2', '/v2/contributors/{contributor_id}/collections/{id}', params, params2] as const
}

export function getV2ContributorsContributorIdCollectionsIdQueryOptions<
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
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ContributorsContributorIdCollectionsIdQueryKey>
  >({
    queryKey: getV2ContributorsContributorIdCollectionsIdQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .contributors(params)
        .collections(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsContributorIdCollectionsIdQueryKey>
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
      ...getV2ContributorsContributorIdCollectionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ContributorsContributorIdCollectionsId<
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
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ContributorsContributorIdCollectionsIdQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2ContributorsContributorIdCollectionsIdQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ContributorsContributorIdCollectionsIdItemsQueryKey(
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/contributors/{contributor_id}/collections/{id}/items',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getV2ContributorsContributorIdCollectionsIdItemsQueryOptions<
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
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v2.contributors>['collections']>['items']['get']
  >[0],
) {
  return queryOptions<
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
    ReturnType<typeof getV2ContributorsContributorIdCollectionsIdItemsQueryKey>
  >({
    queryKey: getV2ContributorsContributorIdCollectionsIdItemsQueryKey(params, params2, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .contributors(params)
        .collections(params2)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
  options?: {
    query?: Omit<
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
        ReturnType<typeof getV2ContributorsContributorIdCollectionsIdItemsQueryKey>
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
      ...getV2ContributorsContributorIdCollectionsIdItemsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ContributorsContributorIdCollectionsIdItems<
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
  params: Parameters<typeof client.v2.contributors>[0],
  params2: Parameters<ReturnType<typeof client.v2.contributors>['collections']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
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
        ReturnType<typeof getV2ContributorsContributorIdCollectionsIdItemsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2ContributorsContributorIdCollectionsIdItemsQueryOptions<TData, TError>(
        params,
        params2,
        clientOptions,
      ),
      ...queryOptions,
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cv.images.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.cv.images.post>[0]
          options?: Parameters<typeof client.v2.cv.images.post>[1]
        },
        TOnMutateResult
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

export function getV2CvKeywordsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>['error'], null>,
>(options: Parameters<typeof client.v2.cv.keywords.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CvKeywordsQueryKey>
  >({
    queryKey: getV2CvKeywordsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.cv.keywords.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2CvKeywords<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CvKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.keywords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CvKeywordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CvKeywords<
  TData = Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.cv.keywords.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2CvKeywordsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.keywords.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CvKeywordsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CvSimilarImagesQueryKey(
  options: Parameters<typeof client.v2.cv.similar.images.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cv/similar/images', keyArgs] as const
}

export function getV2CvSimilarImagesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>['error'], null>,
>(options: Parameters<typeof client.v2.cv.similar.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CvSimilarImagesQueryKey>
  >({
    queryKey: getV2CvSimilarImagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.cv.similar.images.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CvSimilarImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.similar.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CvSimilarImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CvSimilarImages<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.cv.similar.images.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CvSimilarImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.similar.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CvSimilarImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2CvSimilarVideosQueryKey(
  options: Parameters<typeof client.v2.cv.similar.videos.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/cv/similar/videos', keyArgs] as const
}

export function getV2CvSimilarVideosQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>['error'], null>,
>(options: Parameters<typeof client.v2.cv.similar.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2CvSimilarVideosQueryKey>
  >({
    queryKey: getV2CvSimilarVideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.cv.similar.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CvSimilarVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.similar.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2CvSimilarVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2CvSimilarVideos<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.cv.similar.videos.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2CvSimilarVideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.cv.similar.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2CvSimilarVideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialCategoriesQueryKey() {
  return ['v2', '/v2/editorial/categories'] as const
}

export function getV2EditorialCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.editorial.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialCategoriesQueryKey>
  >({
    queryKey: getV2EditorialCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EditorialCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EditorialCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialImagesCategoriesQueryKey() {
  return ['v2', '/v2/editorial/images/categories'] as const
}

export function getV2EditorialImagesCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.editorial.images.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesCategoriesQueryKey>
  >({
    queryKey: getV2EditorialImagesCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.images.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesCategoriesQueryKey>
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
      ...getV2EditorialImagesCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesCategories<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.images.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EditorialImagesCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getV2EditorialImagesLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.editorial.images.licenses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesLicensesQueryKey>
  >({
    queryKey: getV2EditorialImagesLicensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.images.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.images.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EditorialImagesLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesLicenses<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.licenses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.images.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EditorialImagesLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getV2EditorialImagesLivefeedsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.editorial.images.livefeeds.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesLivefeedsQueryKey>
  >({
    queryKey: getV2EditorialImagesLivefeedsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.images.livefeeds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLivefeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.livefeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialImagesLivefeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesLivefeeds<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.livefeeds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLivefeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.livefeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialImagesLivefeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialImagesLivefeedsIdQueryKey(
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/livefeeds/{id}', params, keyArgs] as const
}

export function getV2EditorialImagesLivefeedsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesLivefeedsIdQueryKey>
  >({
    queryKey: getV2EditorialImagesLivefeedsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.images
        .livefeeds(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLivefeedsIdQueryKey>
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
      ...getV2EditorialImagesLivefeedsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesLivefeedsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLivefeedsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EditorialImagesLivefeedsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EditorialImagesLivefeedsIdItemsQueryKey(
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/livefeeds/{id}/items', params, keyArgs] as const
}

export function getV2EditorialImagesLivefeedsIdItemsQueryOptions<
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
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesLivefeedsIdItemsQueryKey>
  >({
    queryKey: getV2EditorialImagesLivefeedsIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.images
        .livefeeds(params)
        .items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLivefeedsIdItemsQueryKey>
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
      ...getV2EditorialImagesLivefeedsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesLivefeedsIdItems<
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
  params: Parameters<typeof client.v2.editorial.images.livefeeds>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesLivefeedsIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.images.livefeeds>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EditorialImagesLivefeedsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV2EditorialImagesSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.editorial.images.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesSearchQueryKey>
  >({
    queryKey: getV2EditorialImagesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.images.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialImagesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesSearch<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialImagesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialImagesUpdatedQueryKey(
  options: Parameters<typeof client.v2.editorial.images.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/updated', keyArgs] as const
}

export function getV2EditorialImagesUpdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.editorial.images.updated.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesUpdatedQueryKey>
  >({
    queryKey: getV2EditorialImagesUpdatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.images.updated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialImagesUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesUpdated<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.images.updated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.images.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialImagesUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialImagesIdQueryKey(
  params: Parameters<typeof client.v2.editorial.images>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/images/{id}', params, keyArgs] as const
}

export function getV2EditorialImagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.images>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialImagesIdQueryKey>
  >({
    queryKey: getV2EditorialImagesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial
        .images(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.editorial.images>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesIdQueryKey>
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
      ...getV2EditorialImagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.images>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EditorialImagesIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV2EditorialLivefeedsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>['error'], null>,
>(options: Parameters<typeof client.v2.editorial.livefeeds.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialLivefeedsQueryKey>
  >({
    queryKey: getV2EditorialLivefeedsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.livefeeds.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialLivefeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.livefeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialLivefeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialLivefeeds<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.livefeeds.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialLivefeedsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.livefeeds.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialLivefeedsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialLivefeedsIdQueryKey(
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/livefeeds/{id}', params, keyArgs] as const
}

export function getV2EditorialLivefeedsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialLivefeedsIdQueryKey>
  >({
    queryKey: getV2EditorialLivefeedsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial
        .livefeeds(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialLivefeedsIdQueryKey>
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
      ...getV2EditorialLivefeedsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialLivefeedsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialLivefeedsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EditorialLivefeedsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EditorialLivefeedsIdItemsQueryKey(
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/livefeeds/{id}/items', params, keyArgs] as const
}

export function getV2EditorialLivefeedsIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialLivefeedsIdItemsQueryKey>
  >({
    queryKey: getV2EditorialLivefeedsIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial
        .livefeeds(params)
        .items.get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialLivefeedsIdItemsQueryKey>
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
      ...getV2EditorialLivefeedsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialLivefeedsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.livefeeds>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialLivefeedsIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.livefeeds>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EditorialLivefeedsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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

export function getV2EditorialSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.search.get>>['error'], null>,
>(options: Parameters<typeof client.v2.editorial.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.editorial.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialSearchQueryKey>
  >({
    queryKey: getV2EditorialSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.search.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialUpdatedQueryKey(
  options: Parameters<typeof client.v2.editorial.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/updated', keyArgs] as const
}

export function getV2EditorialUpdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.updated.get>>['error'], null>,
>(options: Parameters<typeof client.v2.editorial.updated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.editorial.updated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialUpdatedQueryKey>
  >({
    queryKey: getV2EditorialUpdatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.updated.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.updated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.editorial.updated.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.updated.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialVideosCategoriesQueryKey() {
  return ['v2', '/v2/editorial/videos/categories'] as const
}

export function getV2EditorialVideosCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.editorial.videos.categories.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialVideosCategoriesQueryKey>
  >({
    queryKey: getV2EditorialVideosCategoriesQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.videos.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosCategoriesQueryKey>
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
      ...getV2EditorialVideosCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialVideosCategories<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.videos.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.videos.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2EditorialVideosCategoriesQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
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

export function getV2EditorialVideosLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.editorial.videos.licenses.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialVideosLicensesQueryKey>
  >({
    queryKey: getV2EditorialVideosLicensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.videos.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.videos.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2EditorialVideosLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialVideosLicenses<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.videos.licenses.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.editorial.videos.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2EditorialVideosLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getV2EditorialVideosSearchQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.editorial.videos.search.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialVideosSearchQueryKey>
  >({
    queryKey: getV2EditorialVideosSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial.videos.search.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialVideosSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialVideosSearch<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.editorial.videos.search.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.editorial.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialVideosSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2EditorialVideosIdQueryKey(
  params: Parameters<typeof client.v2.editorial.videos>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.videos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/videos/{id}', params, keyArgs] as const
}

export function getV2EditorialVideosIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.videos>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial.videos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialVideosIdQueryKey>
  >({
    queryKey: getV2EditorialVideosIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.editorial
        .videos(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.editorial.videos>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosIdQueryKey>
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
      ...getV2EditorialVideosIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2EditorialVideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial.videos>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialVideosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getV2EditorialVideosIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2EditorialIdQueryKey(
  params: Parameters<typeof client.v2.editorial>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/editorial/{id}', params, keyArgs] as const
}

export function getV2EditorialIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial>[0],
  options: Parameters<ReturnType<typeof client.v2.editorial>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2EditorialIdQueryKey>
  >({
    queryKey: getV2EditorialIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .editorial(params)
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.editorial>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2EditorialIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2EditorialId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.editorial>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.editorial>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2EditorialIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.v2.editorial>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2EditorialIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ImagesQueryKey(options: Parameters<typeof client.v2.images.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images', keyArgs] as const
}

export function getV2ImagesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.get>>['error'], null>,
>(options: Parameters<typeof client.v2.images.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesQueryKey>
  >({
    queryKey: getV2ImagesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Images<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Images<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ImagesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.images.post>[0]
          options?: Parameters<typeof client.v2.images.post>[1]
        },
        TOnMutateResult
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

export function getV2ImagesCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.images.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesCategoriesQueryKey>
  >({
    queryKey: getV2ImagesCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ImagesCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ImagesCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ImagesCollectionsQueryKey(
  options?: Parameters<typeof client.v2.images.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections', keyArgs] as const
}

export function getV2ImagesCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.images.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesCollectionsQueryKey>
  >({
    queryKey: getV2ImagesCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ImagesCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ImagesCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getV2ImagesCollectionsFeaturedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.images.collections.featured.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesCollectionsFeaturedQueryKey>
  >({
    queryKey: getV2ImagesCollectionsFeaturedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.collections.featured.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsFeaturedQueryKey>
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
      ...getV2ImagesCollectionsFeaturedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ImagesCollectionsFeatured<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.collections.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.collections.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ImagesCollectionsFeaturedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ImagesCollectionsFeaturedIdQueryKey(
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/featured/{id}', params, keyArgs] as const
}

export function getV2ImagesCollectionsFeaturedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesCollectionsFeaturedIdQueryKey>
  >({
    queryKey: getV2ImagesCollectionsFeaturedIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.collections
        .featured(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsFeaturedIdQueryKey>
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
      ...getV2ImagesCollectionsFeaturedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ImagesCollectionsFeaturedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsFeaturedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ImagesCollectionsFeaturedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ImagesCollectionsFeaturedIdItemsQueryKey(
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/featured/{id}/items', params, keyArgs] as const
}

export function getV2ImagesCollectionsFeaturedIdItemsQueryOptions<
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
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesCollectionsFeaturedIdItemsQueryKey>
  >({
    queryKey: getV2ImagesCollectionsFeaturedIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.collections
        .featured(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsFeaturedIdItemsQueryKey>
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
      ...getV2ImagesCollectionsFeaturedIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ImagesCollectionsFeaturedIdItems<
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
  params: Parameters<typeof client.v2.images.collections.featured>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.images.collections.featured>['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsFeaturedIdItemsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2ImagesCollectionsFeaturedIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2ImagesCollectionsIdQueryKey(
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/{id}', params, keyArgs] as const
}

export function getV2ImagesCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesCollectionsIdQueryKey>
  >({
    queryKey: getV2ImagesCollectionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsIdQueryKey>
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
      ...getV2ImagesCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ImagesCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ImagesCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.images.collections>[0]) {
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
      const { data, error } = await client.v2.images.collections(params).post(body, options)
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
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.images.collections>[0]) {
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
      const { data, error } = await client.v2.images.collections(params).delete(body, options)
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
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/collections/{id}/items', params, keyArgs] as const
}

export function getV2ImagesCollectionsIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesCollectionsIdItemsQueryKey>
  >({
    queryKey: getV2ImagesCollectionsIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images
        .collections(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsIdItemsQueryKey>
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
      ...getV2ImagesCollectionsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2ImagesCollectionsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesCollectionsIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2ImagesCollectionsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.images.collections>[0]) {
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
      const { data, error } = await client.v2.images.collections(params).items.post(body, options)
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
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.v2.images.collections>[0]) {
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
      const { data, error } = await client.v2.images.collections(params).items.delete(body, options)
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
  params: Parameters<typeof client.v2.images.collections>[0],
  options?: {
    mutation?: Omit<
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

export function getV2ImagesLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.images.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesLicensesQueryKey>
  >({
    queryKey: getV2ImagesLicensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ImagesLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ImagesLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v2.images.licenses>[0]) {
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
      const { data, error } = await client.v2.images.licenses(params).downloads.post(body, options)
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
  params: Parameters<typeof client.v2.images.licenses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getV2ImagesRecommendationsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.recommendations.get>>['error'], null>,
>(options: Parameters<typeof client.v2.images.recommendations.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesRecommendationsQueryKey>
  >({
    queryKey: getV2ImagesRecommendationsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.recommendations.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ImagesRecommendationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesRecommendations<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.recommendations.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.recommendations.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesRecommendationsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.recommendations.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ImagesRecommendationsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ImagesSearchQueryKey(
  options?: Parameters<typeof client.v2.images.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/search', keyArgs] as const
}

export function getV2ImagesSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.search.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.images.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesSearchQueryKey>
  >({
    queryKey: getV2ImagesSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2ImagesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ImagesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ImagesSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ImagesSearchSuggestionsQueryKey(
  options: Parameters<typeof client.v2.images.search.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/search/suggestions', keyArgs] as const
}

export function getV2ImagesSearchSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.images.search.suggestions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesSearchSuggestionsQueryKey>
  >({
    queryKey: getV2ImagesSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.search.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesSearchSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.search.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2ImagesSearchSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesSearchSuggestions<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.images.search.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesSearchSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.images.search.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2ImagesSearchSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getV2ImagesUpdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.updated.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.images.updated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.images.updated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesUpdatedQueryKey>
  >({
    queryKey: getV2ImagesUpdatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.images.updated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.updated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ImagesUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.images.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.images.updated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.images.updated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.images.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ImagesUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ImagesIdQueryKey(
  params: Parameters<typeof client.v2.images>[0],
  options?: Parameters<ReturnType<typeof client.v2.images>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/{id}', params, keyArgs] as const
}

export function getV2ImagesIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.images>[0],
  options?: Parameters<ReturnType<typeof client.v2.images>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesIdQueryKey>
  >({
    queryKey: getV2ImagesIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .images(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2ImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.images>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.images>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ImagesIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2ImagesIdSimilarQueryKey(
  params: Parameters<typeof client.v2.images>[0],
  options?: Parameters<ReturnType<typeof client.v2.images>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/images/{id}/similar', params, keyArgs] as const
}

export function getV2ImagesIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images>[0],
  options?: Parameters<ReturnType<typeof client.v2.images>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2ImagesIdSimilarQueryKey>
  >({
    queryKey: getV2ImagesIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .images(params)
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.images>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2ImagesIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2ImagesIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.images>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.images>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2ImagesIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.images>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2ImagesIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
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

export function getV2OauthAuthorizeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>['error'], null>,
>(options: Parameters<typeof client.v2.oauth.authorize.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2OauthAuthorizeQueryKey>
  >({
    queryKey: getV2OauthAuthorizeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.oauth.authorize.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2OauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2OauthAuthorize<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.oauth.authorize.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2OauthAuthorizeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.oauth.authorize.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2OauthAuthorizeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SfxQueryKey(options: Parameters<typeof client.v2.sfx.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sfx', keyArgs] as const
}

export function getV2SfxQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.get>>['error'], null>,
>(options: Parameters<typeof client.v2.sfx.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SfxQueryKey>
  >({
    queryKey: getV2SfxQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sfx.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Sfx<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.sfx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2SfxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Sfx<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sfx.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.sfx.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2SfxQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SfxLicensesQueryKey(
  options?: Parameters<typeof client.v2.sfx.licenses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sfx/licenses', keyArgs] as const
}

export function getV2SfxLicensesQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.sfx.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SfxLicensesQueryKey>
  >({
    queryKey: getV2SfxLicensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sfx.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SfxLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sfx.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SfxLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SfxLicenses<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sfx.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SfxLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sfx.licenses.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.v2.sfx.licenses.post>[0]
          options?: Parameters<typeof client.v2.sfx.licenses.post>[1]
        },
        TOnMutateResult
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
>(params: Parameters<typeof client.v2.sfx.licenses>[0]) {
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
      const { data, error } = await client.v2.sfx.licenses(params).downloads.post(body, options)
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
  params: Parameters<typeof client.v2.sfx.licenses>[0],
  options?: {
    mutation?: Omit<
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

export function getV2SfxSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.search.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.sfx.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SfxSearchQueryKey>
  >({
    queryKey: getV2SfxSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.sfx.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2SfxSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sfx.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SfxSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SfxSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.sfx.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.sfx.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.sfx.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SfxSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2SfxIdQueryKey(
  params: Parameters<typeof client.v2.sfx>[0],
  options?: Parameters<ReturnType<typeof client.v2.sfx>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/sfx/{id}', params, keyArgs] as const
}

export function getV2SfxIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.sfx>[0],
  options?: Parameters<ReturnType<typeof client.v2.sfx>['get']>[0],
) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2SfxIdQueryKey>
  >({
    queryKey: getV2SfxIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .sfx(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2SfxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.sfx>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sfx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2SfxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2SfxId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.sfx>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.sfx>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2SfxIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.sfx>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2SfxIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2TestQueryKey(options?: Parameters<typeof client.v2.test.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/test', keyArgs] as const
}

export function getV2TestQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.test.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TestQueryKey>
  >({
    queryKey: getV2TestQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.test.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Test<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2TestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Test<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.test.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TestQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.test.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2TestQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2TestValidateQueryKey(
  options: Parameters<typeof client.v2.test.validate.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/test/validate', keyArgs] as const
}

export function getV2TestValidateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.validate.get>>['error'], null>,
>(options: Parameters<typeof client.v2.test.validate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2TestValidateQueryKey>
  >({
    queryKey: getV2TestValidateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.test.validate.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2TestValidate<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TestValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.test.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2TestValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2TestValidate<
  TData = Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.test.validate.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.test.validate.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2TestValidateQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.test.validate.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2TestValidateQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserQueryKey() {
  return ['v2', '/v2/user'] as const
}

export function getV2UserQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserQueryKey>
  >({
    queryKey: getV2UserQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2User<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2User<
  TData = Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.user.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserAccessTokenQueryKey() {
  return ['v2', '/v2/user/access_token'] as const
}

export function getV2UserAccessTokenQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.access_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.access_token.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.access_token.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.access_token.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserAccessTokenQueryKey>
  >({
    queryKey: getV2UserAccessTokenQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.access_token.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.access_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAccessTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.access_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserAccessTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserAccessToken<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.access_token.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.access_token.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.access_token.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserAccessTokenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.access_token.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserAccessTokenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2UserSubscriptionsQueryKey() {
  return ['v2', '/v2/user/subscriptions'] as const
}

export function getV2UserSubscriptionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.user.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2UserSubscriptionsQueryKey>
  >({
    queryKey: getV2UserSubscriptionsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.user.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2UserSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2UserSubscriptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.user.subscriptions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2UserSubscriptionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.user.subscriptions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2UserSubscriptionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VideosQueryKey(options: Parameters<typeof client.v2.videos.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos', keyArgs] as const
}

export function getV2VideosQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.get>>['error'], null>,
>(options: Parameters<typeof client.v2.videos.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosQueryKey>
  >({
    queryKey: getV2VideosQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2Videos<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2VideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2Videos<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.videos.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2VideosQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VideosCategoriesQueryKey(
  options?: Parameters<typeof client.v2.videos.categories.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/categories', keyArgs] as const
}

export function getV2VideosCategoriesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.categories.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.videos.categories.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.categories.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosCategoriesQueryKey>
  >({
    queryKey: getV2VideosCategoriesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.categories.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VideosCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosCategories<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.categories.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.categories.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.categories.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCategoriesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.categories.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VideosCategoriesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VideosCollectionsQueryKey(
  options?: Parameters<typeof client.v2.videos.collections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections', keyArgs] as const
}

export function getV2VideosCollectionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.collections.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.videos.collections.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.collections.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosCollectionsQueryKey>
  >({
    queryKey: getV2VideosCollectionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.collections.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VideosCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosCollections<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.collections.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.collections.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.collections.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.collections.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VideosCollectionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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

export function getV2VideosCollectionsFeaturedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>['error'],
    null
  >,
>(options?: Parameters<typeof client.v2.videos.collections.featured.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosCollectionsFeaturedQueryKey>
  >({
    queryKey: getV2VideosCollectionsFeaturedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.collections.featured.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsFeaturedQueryKey>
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
      ...getV2VideosCollectionsFeaturedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VideosCollectionsFeatured<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.collections.featured.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsFeaturedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.collections.featured.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VideosCollectionsFeaturedQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2VideosCollectionsFeaturedIdQueryKey(
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/featured/{id}', params, keyArgs] as const
}

export function getV2VideosCollectionsFeaturedIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosCollectionsFeaturedIdQueryKey>
  >({
    queryKey: getV2VideosCollectionsFeaturedIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.collections
        .featured(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsFeaturedIdQueryKey>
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
      ...getV2VideosCollectionsFeaturedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VideosCollectionsFeaturedId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsFeaturedIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VideosCollectionsFeaturedIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2VideosCollectionsFeaturedIdItemsQueryKey(
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/featured/{id}/items', params, keyArgs] as const
}

export function getV2VideosCollectionsFeaturedIdItemsQueryOptions<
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
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosCollectionsFeaturedIdItemsQueryKey>
  >({
    queryKey: getV2VideosCollectionsFeaturedIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.collections
        .featured(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsFeaturedIdItemsQueryKey>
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
      ...getV2VideosCollectionsFeaturedIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VideosCollectionsFeaturedIdItems<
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
  params: Parameters<typeof client.v2.videos.collections.featured>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<typeof client.v2.videos.collections.featured>['items']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsFeaturedIdItemsQueryKey>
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
  return useSuspenseQuery(
    {
      ...getV2VideosCollectionsFeaturedIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV2VideosCollectionsIdQueryKey(
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/{id}', params, keyArgs] as const
}

export function getV2VideosCollectionsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosCollectionsIdQueryKey>
  >({
    queryKey: getV2VideosCollectionsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos
        .collections(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsIdQueryKey>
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
      ...getV2VideosCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VideosCollectionsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos.collections>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VideosCollectionsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.videos.collections>[0]) {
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
      const { data, error } = await client.v2.videos.collections(params).post(body, options)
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
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    mutation?: Omit<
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
>(params: Parameters<typeof client.v2.videos.collections>[0]) {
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
      const { data, error } = await client.v2.videos.collections(params).delete(body, options)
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
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    mutation?: Omit<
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
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/collections/{id}/items', params, keyArgs] as const
}

export function getV2VideosCollectionsIdItemsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosCollectionsIdItemsQueryKey>
  >({
    queryKey: getV2VideosCollectionsIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos
        .collections(params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsIdItemsQueryKey>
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
      ...getV2VideosCollectionsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV2VideosCollectionsIdItems<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos.collections>['items']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosCollectionsIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos.collections>['items']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV2VideosCollectionsIdItemsQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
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
>(params: Parameters<typeof client.v2.videos.collections>[0]) {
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
      const { data, error } = await client.v2.videos.collections(params).items.post(body, options)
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
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
>(params: Parameters<typeof client.v2.videos.collections>[0]) {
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
      const { data, error } = await client.v2.videos.collections(params).items.delete(body, options)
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
  params: Parameters<typeof client.v2.videos.collections>[0],
  options?: {
    mutation?: Omit<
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

export function getV2VideosLicensesQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.licenses.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.videos.licenses.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.licenses.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosLicensesQueryKey>
  >({
    queryKey: getV2VideosLicensesQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.licenses.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VideosLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosLicenses<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.licenses.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.licenses.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.licenses.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosLicensesQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.licenses.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VideosLicensesQueryOptions<TData, TError>(clientOptions), ...queryOptions },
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
>(params: Parameters<typeof client.v2.videos.licenses>[0]) {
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
      const { data, error } = await client.v2.videos.licenses(params).downloads.post(body, options)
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
  params: Parameters<typeof client.v2.videos.licenses>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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

export function getV2VideosSearchQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.search.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.videos.search.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosSearchQueryKey>
  >({
    queryKey: getV2VideosSearchQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV2VideosSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VideosSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosSearch<
  TData = Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.search.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosSearchQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VideosSearchQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VideosSearchSuggestionsQueryKey(
  options: Parameters<typeof client.v2.videos.search.suggestions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/search/suggestions', keyArgs] as const
}

export function getV2VideosSearchSuggestionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>['error'],
    null
  >,
>(options: Parameters<typeof client.v2.videos.search.suggestions.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosSearchSuggestionsQueryKey>
  >({
    queryKey: getV2VideosSearchSuggestionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.search.suggestions.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosSearchSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.videos.search.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV2VideosSearchSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosSearchSuggestions<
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
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.v2.videos.search.suggestions.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosSearchSuggestionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v2.videos.search.suggestions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV2VideosSearchSuggestionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VideosUpdatedQueryKey(
  options?: Parameters<typeof client.v2.videos.updated.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/updated', keyArgs] as const
}

export function getV2VideosUpdatedQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.updated.get>>['error'], null>,
>(options?: Parameters<typeof client.v2.videos.updated.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v2.videos.updated.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosUpdatedQueryKey>
  >({
    queryKey: getV2VideosUpdatedQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2.videos.updated.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.updated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VideosUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosUpdated<
  TData = Extract<
    Awaited<ReturnType<typeof client.v2.videos.updated.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v2.videos.updated.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v2.videos.updated.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosUpdatedQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v2.videos.updated.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VideosUpdatedQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VideosIdQueryKey(
  params: Parameters<typeof client.v2.videos>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/{id}', params, keyArgs] as const
}

export function getV2VideosIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.videos>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosIdQueryKey>
  >({
    queryKey: getV2VideosIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .videos(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV2VideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VideosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VideosIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getV2VideosIdSimilarQueryKey(
  params: Parameters<typeof client.v2.videos>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos>['similar']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/videos/{id}/similar', params, keyArgs] as const
}

export function getV2VideosIdSimilarQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos>[0],
  options?: Parameters<ReturnType<typeof client.v2.videos>['similar']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV2VideosIdSimilarQueryKey>
  >({
    queryKey: getV2VideosIdSimilarQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v2
        .videos(params)
        .similar.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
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
  params: Parameters<typeof client.v2.videos>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getV2VideosIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV2VideosIdSimilar<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.videos>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v2.videos>['similar']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV2VideosIdSimilarQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v2.videos>['similar']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getV2VideosIdSimilarQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
