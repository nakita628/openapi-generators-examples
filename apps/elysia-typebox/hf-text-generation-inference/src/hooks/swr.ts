import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getChatTokenizeKey() {
  return ['chat_tokenize'] as const
}

export function getGenerateKey() {
  return ['generate'] as const
}

export function getGenerateStreamKey() {
  return ['generate_stream'] as const
}

export function getHealthKey() {
  return ['health'] as const
}

export function getInfoKey() {
  return ['info'] as const
}

export function getInvocationsKey() {
  return ['invocations'] as const
}

export function getMetricsKey() {
  return ['metrics'] as const
}

export function getTokenizeKey() {
  return ['tokenize'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostIndexKey() {
  return ['', '/', 'POST'] as const
}

export function usePostIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
    TError,
    Key,
    { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.post>>, { error: null }>['data'],
      TError,
      Key,
      { body: Parameters<typeof client.post>[0]; options?: Parameters<typeof client.post>[1] }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.post>[0]
            options?: Parameters<typeof client.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostChatTokenizeKey() {
  return ['chat_tokenize', '/chat_tokenize', 'POST'] as const
}

export function usePostChatTokenize<
  TError = Exclude<Awaited<ReturnType<typeof client.chat_tokenize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.chat_tokenize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.chat_tokenize.post>[0]
      options?: Parameters<typeof client.chat_tokenize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostChatTokenizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.chat_tokenize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.chat_tokenize.post>[0]
        options?: Parameters<typeof client.chat_tokenize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.chat_tokenize.post>[0]
            options?: Parameters<typeof client.chat_tokenize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.chat_tokenize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGenerateKey() {
  return ['generate', '/generate', 'POST'] as const
}

export function usePostGenerate<
  TError = Exclude<Awaited<ReturnType<typeof client.generate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.generate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.generate.post>[0]
      options?: Parameters<typeof client.generate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.generate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.generate.post>[0]
        options?: Parameters<typeof client.generate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.generate.post>[0]
            options?: Parameters<typeof client.generate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostGenerateStreamKey() {
  return ['generate_stream', '/generate_stream', 'POST'] as const
}

export function usePostGenerateStream<
  TError = Exclude<Awaited<ReturnType<typeof client.generate_stream.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.generate_stream.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.generate_stream.post>[0]
      options?: Parameters<typeof client.generate_stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostGenerateStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.generate_stream.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.generate_stream.post>[0]
        options?: Parameters<typeof client.generate_stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.generate_stream.post>[0]
            options?: Parameters<typeof client.generate_stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.generate_stream.post(arg.body, arg.options)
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

export function getPostInvocationsKey() {
  return ['invocations', '/invocations', 'POST'] as const
}

export function usePostInvocations<
  TError = Exclude<Awaited<ReturnType<typeof client.invocations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.invocations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.invocations.post>[0]
      options?: Parameters<typeof client.invocations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInvocationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.invocations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.invocations.post>[0]
        options?: Parameters<typeof client.invocations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.invocations.post>[0]
            options?: Parameters<typeof client.invocations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.invocations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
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

export function getPostV1ChatCompletionsKey() {
  return ['v1', '/v1/chat/completions', 'POST'] as const
}

export function usePostV1ChatCompletions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.completions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.chat.completions.post>[0]
      options?: Parameters<typeof client.v1.chat.completions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChatCompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.chat.completions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.chat.completions.post>[0]
        options?: Parameters<typeof client.v1.chat.completions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.chat.completions.post>[0]
            options?: Parameters<typeof client.v1.chat.completions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chat.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CompletionsKey() {
  return ['v1', '/v1/completions', 'POST'] as const
}

export function usePostV1Completions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.completions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.completions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.completions.post>[0]
      options?: Parameters<typeof client.v1.completions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CompletionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.completions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.completions.post>[0]
        options?: Parameters<typeof client.v1.completions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.completions.post>[0]
            options?: Parameters<typeof client.v1.completions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.completions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ModelsKey() {
  return ['v1', '/v1/models'] as const
}

export function useGetV1Models<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Models<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.models.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.models.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ModelsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.models.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
