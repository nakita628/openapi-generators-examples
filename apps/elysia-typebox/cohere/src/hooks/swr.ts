import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV1ChatKey() {
  return ['v1', '/v1/chat', 'POST'] as const
}

export function usePostV1Chat<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.chat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.chat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.chat.post>[0]
      options?: Parameters<typeof client.v1.chat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.chat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.chat.post>[0]
        options?: Parameters<typeof client.v1.chat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.chat.post>[0]
            options?: Parameters<typeof client.v1.chat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.chat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ChatKey() {
  return ['v2', '/v2/chat', 'POST'] as const
}

export function usePostV2Chat<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.chat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.chat.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.chat.post>[0]
      options?: Parameters<typeof client.v2.chat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ChatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.chat.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.chat.post>[0]
        options?: Parameters<typeof client.v2.chat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.chat.post>[0]
            options?: Parameters<typeof client.v2.chat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.chat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ParseKey() {
  return ['v2', '/v2/parse', 'POST'] as const
}

export function usePostV2Parse<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.parse.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.parse.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.parse.post>[0]
      options?: Parameters<typeof client.v2.parse.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ParseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.parse.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.parse.post>[0]
        options?: Parameters<typeof client.v2.parse.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.parse.post>[0]
            options?: Parameters<typeof client.v2.parse.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.parse.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GenerateKey() {
  return ['v1', '/v1/generate', 'POST'] as const
}

export function usePostV1Generate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.generate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.generate.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.generate.post>[0]
      options?: Parameters<typeof client.v1.generate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.generate.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.generate.post>[0]
        options?: Parameters<typeof client.v1.generate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.generate.post>[0]
            options?: Parameters<typeof client.v1.generate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.generate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EmbedKey() {
  return ['v1', '/v1/embed', 'POST'] as const
}

export function usePostV1Embed<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.embed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.embed.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.embed.post>[0]
      options?: Parameters<typeof client.v1.embed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmbedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.embed.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.embed.post>[0]
        options?: Parameters<typeof client.v1.embed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.embed.post>[0]
            options?: Parameters<typeof client.v1.embed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.embed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmbedKey() {
  return ['v2', '/v2/embed', 'POST'] as const
}

export function usePostV2Embed<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.embed.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.embed.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.embed.post>[0]
      options?: Parameters<typeof client.v2.embed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmbedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.embed.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.embed.post>[0]
        options?: Parameters<typeof client.v2.embed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.embed.post>[0]
            options?: Parameters<typeof client.v2.embed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.embed.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2AudioTranscriptionsKey() {
  return ['v2', '/v2/audio/transcriptions', 'POST'] as const
}

export function usePostV2AudioTranscriptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.audio.transcriptions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.audio.transcriptions.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.audio.transcriptions.post>[0]
      options?: Parameters<typeof client.v2.audio.transcriptions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2AudioTranscriptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.audio.transcriptions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.audio.transcriptions.post>[0]
        options?: Parameters<typeof client.v2.audio.transcriptions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.audio.transcriptions.post>[0]
            options?: Parameters<typeof client.v2.audio.transcriptions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.audio.transcriptions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BatchesKey(options?: Parameters<typeof client.v2.batches.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/batches', keyArgs] as const
}

export function useGetV2Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batches.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.batches.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.batches.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2BatchesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.batches.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.batches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2BatchesKey() {
  return ['v2', '/v2/batches', 'POST'] as const
}

export function usePostV2Batches<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.batches.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.batches.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.batches.post>[0]
      options?: Parameters<typeof client.v2.batches.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BatchesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.batches.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.batches.post>[0]
        options?: Parameters<typeof client.v2.batches.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.batches.post>[0]
            options?: Parameters<typeof client.v2.batches.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.batches.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BatchesIdKey(params: Parameters<typeof client.v2.batches>[0]) {
  return ['v2', '/v2/batches/{id}', params] as const
}

export function useGetV2BatchesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2BatchesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BatchesId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.batches>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.batches>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2BatchesIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.batches>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.batches(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1EmbedJobsKey() {
  return ['v1', '/v1/embed-jobs'] as const
}

export function useGetV1EmbedJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['embed-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1EmbedJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['embed-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmbedJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['embed-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1EmbedJobsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['embed-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['embed-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EmbedJobsKey() {
  return ['v1', '/v1/embed-jobs', 'POST'] as const
}

export function usePostV1EmbedJobs<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v1)['embed-jobs']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['embed-jobs']['post']>[0]
      options?: Parameters<(typeof client.v1)['embed-jobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmbedJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['embed-jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['embed-jobs']['post']>[0]
        options?: Parameters<(typeof client.v1)['embed-jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['embed-jobs']['post']>[0]
            options?: Parameters<(typeof client.v1)['embed-jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['embed-jobs'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1EmbedJobsIdKey(params: Parameters<(typeof client.v1)['embed-jobs']>[0]) {
  return ['v1', '/v1/embed-jobs/{id}', params] as const
}

export function useGetV1EmbedJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['embed-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmbedJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['embed-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EmbedJobsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['embed-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EmbedJobsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['embed-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EmbedJobsIdCancelKey() {
  return ['v1', '/v1/embed-jobs/{id}/cancel', 'POST'] as const
}

export function usePostV1EmbedJobsIdCancel<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['embed-jobs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EmbedJobsIdCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['embed-jobs']>['cancel']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['embed-jobs'](params).cancel.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1RerankKey() {
  return ['v1', '/v1/rerank', 'POST'] as const
}

export function usePostV1Rerank<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.rerank.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.rerank.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.rerank.post>[0]
      options?: Parameters<typeof client.v1.rerank.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RerankKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.rerank.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.rerank.post>[0]
        options?: Parameters<typeof client.v1.rerank.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.rerank.post>[0]
            options?: Parameters<typeof client.v1.rerank.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.rerank.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2RerankKey() {
  return ['v2', '/v2/rerank', 'POST'] as const
}

export function usePostV2Rerank<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.rerank.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.rerank.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.rerank.post>[0]
      options?: Parameters<typeof client.v2.rerank.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2RerankKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.rerank.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.rerank.post>[0]
        options?: Parameters<typeof client.v2.rerank.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.rerank.post>[0]
            options?: Parameters<typeof client.v2.rerank.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.rerank.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ClassifyKey() {
  return ['v1', '/v1/classify', 'POST'] as const
}

export function usePostV1Classify<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.classify.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.classify.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.classify.post>[0]
      options?: Parameters<typeof client.v1.classify.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ClassifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.classify.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.classify.post>[0]
        options?: Parameters<typeof client.v1.classify.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.classify.post>[0]
            options?: Parameters<typeof client.v1.classify.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.classify.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsKey(options?: Parameters<typeof client.v1.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/datasets', keyArgs] as const
}

export function useGetV1Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DatasetsKey() {
  return ['v1', '/v1/datasets', 'POST'] as const
}

export function usePostV1Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.datasets.post>[0]
      options: Parameters<typeof client.v1.datasets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.datasets.post>[0]
        options: Parameters<typeof client.v1.datasets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.datasets.post>[0]
            options: Parameters<typeof client.v1.datasets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DatasetsUsageKey() {
  return ['v1', '/v1/datasets/usage'] as const
}

export function useGetV1DatasetsUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.datasets.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DatasetsUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.datasets.usage.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.datasets.usage.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.datasets.usage.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DatasetsUsageKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.datasets.usage.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DatasetsIdKey(params: Parameters<typeof client.v1.datasets>[0]) {
  return ['v1', '/v1/datasets/{id}', params] as const
}

export function useGetV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DatasetsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1DatasetsIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1DatasetsIdKey() {
  return ['v1', '/v1/datasets/{id}', 'DELETE'] as const
}

export function useDeleteV1DatasetsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DatasetsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.datasets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SummarizeKey() {
  return ['v1', '/v1/summarize', 'POST'] as const
}

export function usePostV1Summarize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.summarize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.summarize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.summarize.post>[0]
      options?: Parameters<typeof client.v1.summarize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SummarizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.summarize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.summarize.post>[0]
        options?: Parameters<typeof client.v1.summarize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.summarize.post>[0]
            options?: Parameters<typeof client.v1.summarize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.summarize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TokenizeKey() {
  return ['v1', '/v1/tokenize', 'POST'] as const
}

export function usePostV1Tokenize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tokenize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tokenize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tokenize.post>[0]
      options?: Parameters<typeof client.v1.tokenize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TokenizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tokenize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tokenize.post>[0]
        options?: Parameters<typeof client.v1.tokenize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tokenize.post>[0]
            options?: Parameters<typeof client.v1.tokenize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tokenize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DetokenizeKey() {
  return ['v1', '/v1/detokenize', 'POST'] as const
}

export function usePostV1Detokenize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.detokenize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.detokenize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.detokenize.post>[0]
      options?: Parameters<typeof client.v1.detokenize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DetokenizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.detokenize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.detokenize.post>[0]
        options?: Parameters<typeof client.v1.detokenize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.detokenize.post>[0]
            options?: Parameters<typeof client.v1.detokenize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.detokenize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectorsKey(options?: Parameters<typeof client.v1.connectors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/connectors', keyArgs] as const
}

export function useGetV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.connectors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ConnectorsKey() {
  return ['v1', '/v1/connectors', 'POST'] as const
}

export function usePostV1Connectors<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connectors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connectors.post>[0]
      options?: Parameters<typeof client.v1.connectors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connectors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connectors.post>[0]
        options?: Parameters<typeof client.v1.connectors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connectors.post>[0]
            options?: Parameters<typeof client.v1.connectors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectorsIdKey(params: Parameters<typeof client.v1.connectors>[0]) {
  return ['v1', '/v1/connectors/{id}', params] as const
}

export function useGetV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connectors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectorsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connectors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1ConnectorsIdKey() {
  return ['v1', '/v1/connectors/{id}', 'DELETE'] as const
}

export function useDeleteV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1ConnectorsIdKey() {
  return ['v1', '/v1/connectors/{id}', 'PATCH'] as const
}

export function usePatchV1ConnectorsId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1ConnectorsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connectors>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connectors(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorsIdOauthAuthorizeKey() {
  return ['v1', '/v1/connectors/{id}/oauth/authorize', 'POST'] as const
}

export function usePostV1ConnectorsIdOauthAuthorize<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connectors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorsIdOauthAuthorizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.connectors>['oauth']['authorize']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connectors(params)
          .oauth.authorize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ModelsModelKey(params: Parameters<typeof client.v1.models>[0]) {
  return ['v1', '/v1/models/{model}', params] as const
}

export function useGetV1ModelsModel<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsModelKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ModelsModel<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.models>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.models>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsModelKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.models>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.models(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1ModelsKey(options?: Parameters<typeof client.v1.models.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/models', keyArgs] as const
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
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsKey(clientOptions)
        : customKey
      : null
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
    enabled !== false
      ? customKey === undefined
        ? getGetV1ModelsKey(clientOptions)
        : customKey
      : null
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

export function getPostV1CheckApiKeyKey() {
  return ['v1', '/v1/check-api-key', 'POST'] as const
}

export function usePostV1CheckApiKey<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['check-api-key']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['check-api-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v1)['check-api-key']['post']>[0]
      options?: Parameters<(typeof client.v1)['check-api-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CheckApiKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['check-api-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v1)['check-api-key']['post']>[0]
        options?: Parameters<(typeof client.v1)['check-api-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v1)['check-api-key']['post']>[0]
            options?: Parameters<(typeof client.v1)['check-api-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['check-api-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinetuningFinetunedModelsKey(
  options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/finetuning/finetuned-models', keyArgs] as const
}

export function useGetV1FinetuningFinetunedModels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.finetuning['finetuned-models'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinetuningFinetunedModels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.finetuning['finetuned-models'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1FinetuningFinetunedModelsKey() {
  return ['v1', '/v1/finetuning/finetuned-models', 'POST'] as const
}

export function usePostV1FinetuningFinetunedModels<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[0]
      options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1FinetuningFinetunedModelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.finetuning)['finetuned-models']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[0]
        options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[0]
            options?: Parameters<(typeof client.v1.finetuning)['finetuned-models']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.finetuning['finetuned-models'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinetuningFinetunedModelsIdKey(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
) {
  return ['v1', '/v1/finetuning/finetuned-models/{id}', params] as const
}

export function useGetV1FinetuningFinetunedModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.finetuning['finetuned-models'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinetuningFinetunedModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.finetuning['finetuned-models'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1FinetuningFinetunedModelsIdKey() {
  return ['v1', '/v1/finetuning/finetuned-models/{id}', 'DELETE'] as const
}

export function useDeleteV1FinetuningFinetunedModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1FinetuningFinetunedModelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.finetuning['finetuned-models'](params).delete(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1FinetuningFinetunedModelsIdKey() {
  return ['v1', '/v1/finetuning/finetuned-models/{id}', 'PATCH'] as const
}

export function usePatchV1FinetuningFinetunedModelsId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1FinetuningFinetunedModelsIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.finetuning['finetuned-models'](params).patch(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1FinetuningFinetunedModelsFinetunedModelIdEventsKey(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/finetuning/finetuned-models/{finetuned_model_id}/events',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinetuningFinetunedModelsFinetunedModelIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsFinetunedModelIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.finetuning['finetuned-models'](params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinetuningFinetunedModelsFinetunedModelIdEvents<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsFinetunedModelIdEventsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['events']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.finetuning['finetuned-models'](params).events.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsKey(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: Parameters<
    ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['training-step-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/finetuning/finetuned-models/{finetuned_model_id}/training-step-metrics',
    params,
    keyArgs,
  ] as const
}

export function useGetV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.finetuning)['finetuned-models']
        >['training-step-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.finetuning)['finetuned-models']
            >['training-step-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['training-step-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.finetuning)['finetuned-models']
            >['training-step-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.finetuning['finetuned-models'](params)['training-step-metrics'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v1.finetuning)['finetuned-models']
        >['training-step-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.finetuning)['finetuned-models']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.finetuning)['finetuned-models']
            >['training-step-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v1.finetuning)['finetuned-models']>['training-step-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1FinetuningFinetunedModelsFinetunedModelIdTrainingStepMetricsKey(
            params,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v1.finetuning)['finetuned-models']
            >['training-step-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v1.finetuning['finetuned-models'](params)['training-step-metrics'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
