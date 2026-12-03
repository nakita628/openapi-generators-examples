import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1EnCoreWebSmIndexKey() {
  return ['v1', '/v1/en_core_web_sm/'] as const
}

export function useGetV1EnCoreWebSmIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.en_core_web_sm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1EnCoreWebSmIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.en_core_web_sm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnCoreWebSmIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.en_core_web_sm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1EnCoreWebSmIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.en_core_web_sm.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.en_core_web_sm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1EnCoreWebSmDependenciesKey() {
  return ['v1', '/v1/en_core_web_sm/dependencies', 'POST'] as const
}

export function usePostV1EnCoreWebSmDependencies<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.dependencies.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.en_core_web_sm.dependencies.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[0]
      options?: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EnCoreWebSmDependenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.en_core_web_sm.dependencies.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[0]
        options?: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[0]
            options?: Parameters<typeof client.v1.en_core_web_sm.dependencies.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.en_core_web_sm.dependencies.post(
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

export function getPostV1EnCoreWebSmEntitiesKey() {
  return ['v1', '/v1/en_core_web_sm/entities', 'POST'] as const
}

export function usePostV1EnCoreWebSmEntities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.en_core_web_sm.entities.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.en_core_web_sm.entities.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.en_core_web_sm.entities.post>[0]
      options?: Parameters<typeof client.v1.en_core_web_sm.entities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EnCoreWebSmEntitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.en_core_web_sm.entities.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.en_core_web_sm.entities.post>[0]
        options?: Parameters<typeof client.v1.en_core_web_sm.entities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.en_core_web_sm.entities.post>[0]
            options?: Parameters<typeof client.v1.en_core_web_sm.entities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.en_core_web_sm.entities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EnCoreWebSmSentenceDependenciesKey() {
  return ['v1', '/v1/en_core_web_sm/sentence-dependencies', 'POST'] as const
}

export function usePostV1EnCoreWebSmSentenceDependencies<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[0]
      options?: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EnCoreWebSmSentenceDependenciesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[0]
        options?: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']>[0]
            options?: Parameters<
              (typeof client.v1.en_core_web_sm)['sentence-dependencies']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.en_core_web_sm['sentence-dependencies'].post(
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

export function getGetV1EnCoreWebSmVersionKey() {
  return ['v1', '/v1/en_core_web_sm/version'] as const
}

export function useGetV1EnCoreWebSmVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.en_core_web_sm.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnCoreWebSmVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.en_core_web_sm.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1EnCoreWebSmVersion<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.en_core_web_sm.version.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1EnCoreWebSmVersionKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.en_core_web_sm.version.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.en_core_web_sm.version.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
