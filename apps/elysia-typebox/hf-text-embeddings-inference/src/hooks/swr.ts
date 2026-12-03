import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostDecodeKey() {
  return ['decode', '/decode', 'POST'] as const
}

export function usePostDecode<
  TError = Exclude<Awaited<ReturnType<typeof client.decode.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.decode.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.decode.post>[0]
      options?: Parameters<typeof client.decode.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDecodeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.decode.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.decode.post>[0]
        options?: Parameters<typeof client.decode.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.decode.post>[0]
            options?: Parameters<typeof client.decode.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.decode.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmbedKey() {
  return ['embed', '/embed', 'POST'] as const
}

export function usePostEmbed<
  TError = Exclude<Awaited<ReturnType<typeof client.embed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.embed.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.embed.post>[0]
      options?: Parameters<typeof client.embed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmbedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.embed.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.embed.post>[0]
        options?: Parameters<typeof client.embed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.embed.post>[0]
            options?: Parameters<typeof client.embed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.embed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmbedAllKey() {
  return ['embed_all', '/embed_all', 'POST'] as const
}

export function usePostEmbedAll<
  TError = Exclude<Awaited<ReturnType<typeof client.embed_all.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.embed_all.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.embed_all.post>[0]
      options?: Parameters<typeof client.embed_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmbedAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.embed_all.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.embed_all.post>[0]
        options?: Parameters<typeof client.embed_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.embed_all.post>[0]
            options?: Parameters<typeof client.embed_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.embed_all.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostEmbedSparseKey() {
  return ['embed_sparse', '/embed_sparse', 'POST'] as const
}

export function usePostEmbedSparse<
  TError = Exclude<Awaited<ReturnType<typeof client.embed_sparse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.embed_sparse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.embed_sparse.post>[0]
      options?: Parameters<typeof client.embed_sparse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEmbedSparseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.embed_sparse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.embed_sparse.post>[0]
        options?: Parameters<typeof client.embed_sparse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.embed_sparse.post>[0]
            options?: Parameters<typeof client.embed_sparse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.embed_sparse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetHealthKey() {
  return ['health', '/health'] as const
}

export function useGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetHealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInfoKey() {
  return ['info', '/info'] as const
}

export function useGetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.info.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.info.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey = enabled !== false ? (customKey === undefined ? getGetInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.info.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.info.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetMetricsKey() {
  return ['metrics', '/metrics'] as const
}

export function useGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMetrics<
  TError = Exclude<Awaited<ReturnType<typeof client.metrics.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.metrics.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetMetricsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.metrics.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.metrics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPredictKey() {
  return ['predict', '/predict', 'POST'] as const
}

export function usePostPredict<
  TError = Exclude<Awaited<ReturnType<typeof client.predict.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.predict.post>[0]
      options?: Parameters<typeof client.predict.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPredictKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.predict.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.predict.post>[0]
        options?: Parameters<typeof client.predict.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.predict.post>[0]
            options?: Parameters<typeof client.predict.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.predict.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostRerankKey() {
  return ['rerank', '/rerank', 'POST'] as const
}

export function usePostRerank<
  TError = Exclude<Awaited<ReturnType<typeof client.rerank.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.rerank.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.rerank.post>[0]
      options?: Parameters<typeof client.rerank.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostRerankKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.rerank.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.rerank.post>[0]
        options?: Parameters<typeof client.rerank.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.rerank.post>[0]
            options?: Parameters<typeof client.rerank.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.rerank.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSimilarityKey() {
  return ['similarity', '/similarity', 'POST'] as const
}

export function usePostSimilarity<
  TError = Exclude<Awaited<ReturnType<typeof client.similarity.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.similarity.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.similarity.post>[0]
      options?: Parameters<typeof client.similarity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSimilarityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.similarity.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.similarity.post>[0]
        options?: Parameters<typeof client.similarity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.similarity.post>[0]
            options?: Parameters<typeof client.similarity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.similarity.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostTokenizeKey() {
  return ['tokenize', '/tokenize', 'POST'] as const
}

export function usePostTokenize<
  TError = Exclude<Awaited<ReturnType<typeof client.tokenize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tokenize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tokenize.post>[0]
      options?: Parameters<typeof client.tokenize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTokenizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tokenize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tokenize.post>[0]
        options?: Parameters<typeof client.tokenize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tokenize.post>[0]
            options?: Parameters<typeof client.tokenize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tokenize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EmbeddingsKey() {
  return ['v1', '/v1/embeddings', 'POST'] as const
}

export function usePostV1Embeddings<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embeddings.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.embeddings.post>[0]
      options?: Parameters<typeof client.v1.embeddings.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmbeddingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.embeddings.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.embeddings.post>[0]
        options?: Parameters<typeof client.v1.embeddings.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.embeddings.post>[0]
            options?: Parameters<typeof client.v1.embeddings.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.embeddings.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
