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

export function getClassifyKey() {
  return ['classify'] as const
}

export function getEmbeddingsKey() {
  return ['embeddings'] as const
}

export function getEmbeddingsAudioKey() {
  return ['embeddings_audio'] as const
}

export function getEmbeddingsImageKey() {
  return ['embeddings_image'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getModelsKey() {
  return ['models'] as const
}

export function getRerankKey() {
  return ['rerank'] as const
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

export function useHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getHealthQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getHealthQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getIndexQueryKey() {
  return ['', '/'] as const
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
    queryKey: getIndexQueryKey(),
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

export function getModelsQueryKey() {
  return ['models', '/models'] as const
}

export function getModelsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(options?: Parameters<typeof client.models.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getModelsQueryKey>
  >({
    queryKey: getModelsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.models.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseModels<
  TData = Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.models.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.models.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getModelsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.models.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getModelsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getPostEmbeddingsMutationKey() {
  return ['embeddings', '/embeddings', 'POST'] as const
}

export function getPostEmbeddingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.embeddings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.embeddings.post>[0]
      options?: Parameters<typeof client.embeddings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbeddingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embeddings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmbeddings<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.embeddings.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.embeddings.post>[0]
          options?: Parameters<typeof client.embeddings.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmbeddingsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostRerankMutationKey() {
  return ['rerank', '/rerank', 'POST'] as const
}

export function getPostRerankMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.rerank.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.rerank.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.rerank.post>[0]
      options?: Parameters<typeof client.rerank.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostRerankMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.rerank.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostRerank<
  TError = Exclude<Awaited<ReturnType<typeof client.rerank.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.rerank.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.rerank.post>[0]
          options?: Parameters<typeof client.rerank.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostRerankMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostClassifyMutationKey() {
  return ['classify', '/classify', 'POST'] as const
}

export function getPostClassifyMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.classify.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.classify.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.classify.post>[0]
      options?: Parameters<typeof client.classify.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostClassifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.classify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostClassify<
  TError = Exclude<Awaited<ReturnType<typeof client.classify.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.classify.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.classify.post>[0]
          options?: Parameters<typeof client.classify.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostClassifyMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmbeddingsImageMutationKey() {
  return ['embeddings_image', '/embeddings_image', 'POST'] as const
}

export function getPostEmbeddingsImageMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings_image.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.embeddings_image.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.embeddings_image.post>[0]
      options?: Parameters<typeof client.embeddings_image.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbeddingsImageMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embeddings_image.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmbeddingsImage<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings_image.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.embeddings_image.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.embeddings_image.post>[0]
          options?: Parameters<typeof client.embeddings_image.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmbeddingsImageMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostEmbeddingsAudioMutationKey() {
  return ['embeddings_audio', '/embeddings_audio', 'POST'] as const
}

export function getPostEmbeddingsAudioMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings_audio.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.embeddings_audio.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.embeddings_audio.post>[0]
      options?: Parameters<typeof client.embeddings_audio.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbeddingsAudioMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embeddings_audio.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostEmbeddingsAudio<
  TError = Exclude<Awaited<ReturnType<typeof client.embeddings_audio.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<Awaited<ReturnType<typeof client.embeddings_audio.post>>, { error: null }>['data'],
        TError,
        {
          body: Parameters<typeof client.embeddings_audio.post>[0]
          options?: Parameters<typeof client.embeddings_audio.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostEmbeddingsAudioMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getMetricsQueryKey() {
  return ['metrics', '/metrics'] as const
}

export function getMetricsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: Parameters<typeof client.metrics.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMetricsQueryKey>
  >({
    queryKey: getMetricsQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.metrics.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMetricsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
