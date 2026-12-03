import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getDecodeKey() {
  return ['decode'] as const
}

export function getEmbedKey() {
  return ['embed'] as const
}

export function getEmbedAllKey() {
  return ['embed_all'] as const
}

export function getEmbedSparseKey() {
  return ['embed_sparse'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getPredictKey() {
  return ['predict'] as const
}

export function getRerankKey() {
  return ['rerank'] as const
}

export function getSimilarityKey() {
  return ['similarity'] as const
}

export function getTokenizeKey() {
  return ['tokenize'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostDecodeMutationKey() {
  return ['decode', '/decode', 'POST'] as const
}

export function getPostDecodeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.decode.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.decode.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.decode.post>[0]
      options?: Parameters<typeof client.decode.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDecodeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.decode.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostDecode<
  TError = Exclude<Awaited<ReturnType<typeof client.decode.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.decode.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.decode.post>[0]
            options?: Parameters<typeof client.decode.post>[1]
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
    const mutationDefaults = getPostDecodeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEmbedMutationKey() {
  return ['embed', '/embed', 'POST'] as const
}

export function getPostEmbedMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.embed.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.embed.post>[0]
      options?: Parameters<typeof client.embed.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbedMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embed.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEmbed<
  TError = Exclude<Awaited<ReturnType<typeof client.embed.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.embed.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.embed.post>[0]
            options?: Parameters<typeof client.embed.post>[1]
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
    const mutationDefaults = getPostEmbedMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEmbedAllMutationKey() {
  return ['embed_all', '/embed_all', 'POST'] as const
}

export function getPostEmbedAllMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.embed_all.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.embed_all.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.embed_all.post>[0]
      options?: Parameters<typeof client.embed_all.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbedAllMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embed_all.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEmbedAll<
  TError = Exclude<Awaited<ReturnType<typeof client.embed_all.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.embed_all.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.embed_all.post>[0]
            options?: Parameters<typeof client.embed_all.post>[1]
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
    const mutationDefaults = getPostEmbedAllMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostEmbedSparseMutationKey() {
  return ['embed_sparse', '/embed_sparse', 'POST'] as const
}

export function getPostEmbedSparseMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.embed_sparse.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.embed_sparse.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.embed_sparse.post>[0]
      options?: Parameters<typeof client.embed_sparse.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEmbedSparseMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.embed_sparse.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEmbedSparse<
  TError = Exclude<Awaited<ReturnType<typeof client.embed_sparse.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.embed_sparse.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.embed_sparse.post>[0]
            options?: Parameters<typeof client.embed_sparse.post>[1]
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
    const mutationDefaults = getPostEmbedSparseMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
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

export function getInfoQueryKey() {
  return ['info', '/info'] as const
}

export function getInfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: Parameters<typeof client.info.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getInfoQueryKey>
  >({
    queryKey: getInfoQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.info.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createInfo<
  TData = Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getInfoQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.info.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getInfoQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createMetrics<
  TData = Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getMetricsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.metrics.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getMetricsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostPredictMutationKey() {
  return ['predict', '/predict', 'POST'] as const
}

export function getPostPredictMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.predict.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.predict.post>[0]
      options?: Parameters<typeof client.predict.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPredictMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.predict.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPredict<
  TError = Exclude<Awaited<ReturnType<typeof client.predict.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.predict.post>[0]
            options?: Parameters<typeof client.predict.post>[1]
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
    const mutationDefaults = getPostPredictMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPostRerank<
  TError = Exclude<Awaited<ReturnType<typeof client.rerank.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.rerank.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.rerank.post>[0]
            options?: Parameters<typeof client.rerank.post>[1]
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
    const mutationDefaults = getPostRerankMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSimilarityMutationKey() {
  return ['similarity', '/similarity', 'POST'] as const
}

export function getPostSimilarityMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.similarity.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.similarity.post>[0]
      options?: Parameters<typeof client.similarity.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSimilarityMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.similarity.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSimilarity<
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.similarity.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.similarity.post>[0]
            options?: Parameters<typeof client.similarity.post>[1]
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
    const mutationDefaults = getPostSimilarityMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostTokenizeMutationKey() {
  return ['tokenize', '/tokenize', 'POST'] as const
}

export function getPostTokenizeMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.tokenize.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.tokenize.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.tokenize.post>[0]
      options?: Parameters<typeof client.tokenize.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostTokenizeMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.tokenize.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostTokenize<
  TError = Exclude<Awaited<ReturnType<typeof client.tokenize.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.tokenize.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.tokenize.post>[0]
            options?: Parameters<typeof client.tokenize.post>[1]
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
    const mutationDefaults = getPostTokenizeMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostV1EmbeddingsMutationKey() {
  return ['v1', '/v1/embeddings', 'POST'] as const
}

export function getPostV1EmbeddingsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.embeddings.post>[0]
      options?: Parameters<typeof client.v1.embeddings.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1EmbeddingsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.embeddings.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1Embeddings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embeddings.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.v1.embeddings.post>[0]
            options?: Parameters<typeof client.v1.embeddings.post>[1]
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
    const mutationDefaults = getPostV1EmbeddingsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
