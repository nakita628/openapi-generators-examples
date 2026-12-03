import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2Key() {
  return ['v2'] as const
}

export function getGetV2ActorsKey(options?: Parameters<typeof client.v2.actors.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors', keyArgs] as const
}

export function useGetV2Actors<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.actors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Actors<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.actors.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.actors.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsKey() {
  return ['v2', '/v2/actors', 'POST'] as const
}

export function usePostV2Actors<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.actors.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.actors.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.actors.post>[0]
      options?: Parameters<typeof client.v2.actors.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.actors.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.actors.post>[0]
        options?: Parameters<typeof client.v2.actors.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.actors.post>[0]
            options?: Parameters<typeof client.v2.actors.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.actors.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}', params] as const
}

export function useGetV2ActorsActorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdKey() {
  return ['v2', '/v2/actors/{actorId}', 'PUT'] as const
}

export function usePutV2ActorsActorId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.actors>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.actors>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.actors>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.actors(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdKey() {
  return ['v2', '/v2/actors/{actorId}', 'DELETE'] as const
}

export function useDeleteV2ActorsActorId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.actors>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.actors(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdVersionsKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/versions', params] as const
}

export function useGetV2ActorsActorIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdVersionsKey() {
  return ['v2', '/v2/actors/{actorId}/versions', 'POST'] as const
}

export function usePostV2ActorsActorIdVersions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdVersionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['versions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.actors>['versions']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.actors(params).versions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdVersionsVersionNumberKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', params, params2] as const
}

export function useGetV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsVersionNumberKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).versions(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdVersionsVersionNumberKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', 'PUT'] as const
}

export function usePutV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdVersionsVersionNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdVersionsVersionNumberKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', 'POST'] as const
}

export function usePostV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdVersionsVersionNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']>[1]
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
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdVersionsVersionNumberKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}', 'DELETE'] as const
}

export function useDeleteV2ActorsActorIdVersionsVersionNumber<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdVersionsVersionNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ActorsActorIdVersionsVersionNumberBuildOnPushKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}/build-on-push', 'PUT'] as const
}

export function usePutV2ActorsActorIdVersionsVersionNumberBuildOnPush<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdVersionsVersionNumberBuildOnPushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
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
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['build-on-push']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['build-on-push'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdVersionsVersionNumberEnvVarsKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}/env-vars', params, params2] as const
}

export function useGetV2ActorsActorIdVersionsVersionNumberEnvVars<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsVersionNumberEnvVarsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdVersionsVersionNumberEnvVars<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsVersionNumberEnvVarsKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdVersionsVersionNumberEnvVarsKey() {
  return ['v2', '/v2/actors/{actorId}/versions/{versionNumber}/env-vars', 'POST'] as const
}

export function usePostV2ActorsActorIdVersionsVersionNumberEnvVars<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdVersionsVersionNumberEnvVarsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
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
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
) {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'](params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    'PUT',
  ] as const
}

export function usePutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['put']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'](params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    'POST',
  ] as const
}

export function usePostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['post']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'](params3)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/versions/{versionNumber}/env-vars/{envVarName}',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['versions']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdVersionsVersionNumberEnvVarsEnvVarNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
          >['delete']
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
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.v2.actors>['versions']>['env-vars']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .versions(params2)
          ['env-vars'](params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdWebhooksKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/webhooks', params] as const
}

export function useGetV2ActorsActorIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdOauthConnectionsKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/oauth-connections', params] as const
}

export function useGetV2ActorsActorIdOauthConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdOauthConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          ['oauth-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdOauthConnections<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdOauthConnectionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['oauth-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          ['oauth-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdBuildsKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/builds', params] as const
}

export function useGetV2ActorsActorIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).builds.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdBuildsKey() {
  return ['v2', '/v2/actors/{actorId}/builds', 'POST'] as const
}

export function usePostV2ActorsActorIdBuilds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdBuildsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[0]
        options: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[0]
            options: Parameters<ReturnType<typeof client.v2.actors>['builds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.actors(params).builds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdBuildsDefaultKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/builds/default', params] as const
}

export function useGetV2ActorsActorIdBuildsDefault<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['default']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsDefaultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).builds.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdBuildsDefault<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['builds']['default']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsDefaultKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['builds']['default']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).builds.default.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdBuildsBuildIdOpenapiJsonKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/builds/{buildId}/openapi.json', params, params2] as const
}

export function useGetV2ActorsActorIdBuildsBuildIdOpenapiJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsBuildIdOpenapiJsonKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .builds(params2)
          ['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdBuildsBuildIdOpenapiJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsBuildIdOpenapiJsonKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.actors>['builds']>['openapi.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .builds(params2)
          ['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdBuildsBuildIdKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/builds/{buildId}', params, params2] as const
}

export function useGetV2ActorsActorIdBuildsBuildId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsBuildIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).builds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdBuildsBuildId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdBuildsBuildIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).builds(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdBuildsBuildIdAbortKey() {
  return ['v2', '/v2/actors/{actorId}/builds/{buildId}/abort', 'POST'] as const
}

export function usePostV2ActorsActorIdBuildsBuildIdAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['builds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdBuildsBuildIdAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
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
              ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['builds']>['abort']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .builds(params2)
          .abort.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsKey(params: Parameters<typeof client.v2.actors>[0]) {
  return ['v2', '/v2/actors/{actorId}/runs', params] as const
}

export function useGetV2ActorsActorIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsKey() {
  return ['v2', '/v2/actors/{actorId}/runs', 'POST'] as const
}

export function usePostV2ActorsActorIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.actors(params).runs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunSyncKey(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors/{actorId}/run-sync', params, keyArgs] as const
}

export function useGetV2ActorsActorIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunSyncKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params)['run-sync'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunSyncKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params)['run-sync'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunSyncKey() {
  return ['v2', '/v2/actors/{actorId}/run-sync', 'POST'] as const
}

export function usePostV2ActorsActorIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['run-sync']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          ['run-sync'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunSyncGetDatasetItemsKey(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors/{actorId}/run-sync-get-dataset-items', params, keyArgs] as const
}

export function useGetV2ActorsActorIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunSyncGetDatasetItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          ['run-sync-get-dataset-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunSyncGetDatasetItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          ['run-sync-get-dataset-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunSyncGetDatasetItemsKey() {
  return ['v2', '/v2/actors/{actorId}/run-sync-get-dataset-items', 'POST'] as const
}

export function usePostV2ActorsActorIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunSyncGetDatasetItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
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
              ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['run-sync-get-dataset-items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          ['run-sync-get-dataset-items'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdValidateInputKey() {
  return ['v2', '/v2/actors/{actorId}/validate-input', 'POST'] as const
}

export function usePostV2ActorsActorIdValidateInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['validate-input']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['validate-input']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdValidateInputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['validate-input']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.actors>['validate-input']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          ['validate-input'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsRunIdResurrectKey() {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}/resurrect', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsRunIdResurrect<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsRunIdResurrectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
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
              ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['runs']>['resurrect']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs(params2)
          .resurrect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastKey(
  params: Parameters<typeof client.v2.actors>[0],
  options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actors/{actorId}/runs/last', params, keyArgs] as const
}

export function useGetV2ActorsActorIdRunsLast<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.last.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLast<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.last.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastDatasetKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset', params] as const
}

export function useGetV2ActorsActorIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastDatasetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.last.dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastDatasetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.last.dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdRunsLastDatasetKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset', 'PUT'] as const
}

export function usePutV2ActorsActorIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdRunsLastDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.dataset.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdRunsLastDatasetKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset', 'DELETE'] as const
}

export function useDeleteV2ActorsActorIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdRunsLastDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.dataset.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastDatasetItemsKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset/items', params] as const
}

export function useGetV2ActorsActorIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.dataset.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.dataset.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastDatasetItemsKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset/items', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastDatasetItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.dataset.items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastDatasetStatisticsKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/dataset/statistics', params] as const
}

export function useGetV2ActorsActorIdRunsLastDatasetStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastDatasetStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.dataset.statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastDatasetStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastDatasetStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.dataset.statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastKeyValueStoreKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store', params] as const
}

export function useGetV2ActorsActorIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdRunsLastKeyValueStoreKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store', 'PUT'] as const
}

export function usePutV2ActorsActorIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdRunsLastKeyValueStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdRunsLastKeyValueStoreKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store', 'DELETE'] as const
}

export function useDeleteV2ActorsActorIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdRunsLastKeyValueStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastKeyValueStoreKeysKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store/keys', params] as const
}

export function useGetV2ActorsActorIdRunsLastKeyValueStoreKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastKeyValueStoreKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastKeyValueStoreRecordsKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/key-value-store/records', params] as const
}

export function useGetV2ActorsActorIdRunsLastKeyValueStoreRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreRecordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastKeyValueStoreRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreRecordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    params,
    params2,
  ] as const
}

export function useGetV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    'PUT',
  ] as const
}

export function usePutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['put']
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
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].records(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    'POST',
  ] as const
}

export function usePostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['post']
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
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].records(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/key-value-store/records/{recordKey}',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdRunsLastKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
          >['delete']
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
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['key-value-store']['records']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['key-value-store'].records(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastRequestQueueKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue', params] as const
}

export function useGetV2ActorsActorIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdRunsLastRequestQueueKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue', 'PUT'] as const
}

export function usePutV2ActorsActorIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdRunsLastRequestQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue', 'DELETE'] as const
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdRunsLastRequestQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastRequestQueueRequestsKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests', params] as const
}

export function useGetV2ActorsActorIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastRequestQueueRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']['post']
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
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsBatchKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/batch', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastRequestQueueRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['post']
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
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/batch', 'DELETE'] as const
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['batch']['delete']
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
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['batch']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['batch']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests.batch.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastRequestQueueRequestsUnlockKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/unlock', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastRequestQueueRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.v2.actors
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastRequestQueueRequestsUnlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['requests']['unlock']['post']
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
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['unlock']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['requests']['unlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests.unlock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}',
    params,
    params2,
  ] as const
}

export function useGetV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}', 'PUT'] as const
}

export function usePutV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['put']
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
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['delete']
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
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}/lock',
    'PUT',
  ] as const
}

export function usePutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['put']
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
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['lock']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['lock']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests(params2)
          .lock.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockKey() {
  return [
    'v2',
    '/v2/actors/{actorId}/runs/last/request-queue/requests/{requestId}/lock',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<
    ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorsActorIdRunsLastRequestQueueRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
          >['lock']['delete']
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
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['lock']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['requests']
              >['lock']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].requests(params2)
          .lock.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastRequestQueueHeadKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/head', params] as const
}

export function useGetV2ActorsActorIdRunsLastRequestQueueHead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueHeadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastRequestQueueHead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastRequestQueueHeadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastRequestQueueHeadLockKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/request-queue/head/lock', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastRequestQueueHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v2.actors>['runs']['last']['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['head']['lock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['head']['lock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['head']['lock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastRequestQueueHeadLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.v2.actors
            >['runs']['last']['request-queue']['head']['lock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['head']['lock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.v2.actors
          >['runs']['last']['request-queue']['head']['lock']['post']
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
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['head']['lock']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.v2.actors
              >['runs']['last']['request-queue']['head']['lock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last['request-queue'].head.lock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsLastLogKey(
  params: Parameters<typeof client.v2.actors>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/last/log', params] as const
}

export function useGetV2ActorsActorIdRunsLastLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.last.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsLastLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsLastLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs.last.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastAbortKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/abort', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['abort']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.abort.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastMetamorphKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/metamorph', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastMetamorph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastMetamorphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['metamorph']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.metamorph.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsLastRebootKey() {
  return ['v2', '/v2/actors/{actorId}/runs/last/reboot', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsLastReboot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsLastRebootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']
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
              ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.actors>['runs']['last']['reboot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs.last.reboot.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorsActorIdRunsRunIdKey(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
) {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}', params, params2] as const
}

export function useGetV2ActorsActorIdRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorsActorIdRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorsActorIdRunsRunIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.actors(params).runs(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsRunIdAbortKey() {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}/abort', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsRunIdAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsRunIdAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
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
              ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['runs']>['abort']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs(params2)
          .abort.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorsActorIdRunsRunIdMetamorphKey() {
  return ['v2', '/v2/actors/{actorId}/runs/{runId}/metamorph', 'POST'] as const
}

export function usePostV2ActorsActorIdRunsRunIdMetamorph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.actors>[0],
  params2: Parameters<ReturnType<typeof client.v2.actors>['runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorsActorIdRunsRunIdMetamorphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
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
              ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.actors>['runs']>['metamorph']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2
          .actors(params)
          .runs(params2)
          .metamorph.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksKey() {
  return ['v2', '/v2/actor-tasks'] as const
}

export function useGetV2ActorTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['actor-tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ActorTasksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['actor-tasks']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ActorTasksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['actor-tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksKey() {
  return ['v2', '/v2/actor-tasks', 'POST'] as const
}

export function usePostV2ActorTasks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-tasks']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['actor-tasks']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2)['actor-tasks']['post']>[0]
      options?: Parameters<(typeof client.v2)['actor-tasks']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['actor-tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2)['actor-tasks']['post']>[0]
        options?: Parameters<(typeof client.v2)['actor-tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2)['actor-tasks']['post']>[0]
            options?: Parameters<(typeof client.v2)['actor-tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}', params] as const
}

export function useGetV2ActorTasksActorTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}', 'PUT'] as const
}

export function usePutV2ActorTasksActorTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorTasksActorTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorTasksActorTaskIdKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}', 'DELETE'] as const
}

export function useDeleteV2ActorTasksActorTaskId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorTasksActorTaskIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdInputKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/input', params] as const
}

export function useGetV2ActorTasksActorTaskIdInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdInputKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).input.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdInputKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).input.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdInputKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/input', 'PUT'] as const
}

export function usePutV2ActorTasksActorTaskIdInput<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorTasksActorTaskIdInputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['input']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).input.put(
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

export function getGetV2ActorTasksActorTaskIdWebhooksKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/webhooks', params] as const
}

export function useGetV2ActorTasksActorTaskIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdWebhooks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdWebhooksKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['webhooks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs', params] as const
}

export function useGetV2ActorTasksActorTaskIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRuns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.post(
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

export function getGetV2ActorTasksActorTaskIdRunSyncKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunSyncKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params)['run-sync'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunSyncKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params)['run-sync'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunSyncKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunSync<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['run-sync']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)['run-sync'].post(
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

export function getGetV2ActorTasksActorTaskIdRunSyncGetDatasetItemsKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync-get-dataset-items', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunSyncGetDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params)['run-sync-get-dataset-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunSyncGetDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params)['run-sync-get-dataset-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunSyncGetDatasetItemsKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/run-sync-get-dataset-items', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunSyncGetDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunSyncGetDatasetItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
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
              ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['run-sync-get-dataset-items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)[
          'run-sync-get-dataset-items'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLast<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastLogKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/log', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastLog<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastLog<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['log']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsLastAbortKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/abort', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastAbort<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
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
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['abort']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.abort.post(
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

export function getPostV2ActorTasksActorTaskIdRunsLastMetamorphKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/metamorph', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastMetamorph<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastMetamorphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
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
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['metamorph']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.metamorph.post(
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

export function getPostV2ActorTasksActorTaskIdRunsLastRebootKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/reboot', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastReboot<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastRebootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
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
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['reboot']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.reboot.post(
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

export function getGetV2ActorTasksActorTaskIdRunsLastDatasetKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastDatasetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastDatasetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdRunsLastDatasetKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset', 'PUT'] as const
}

export function usePutV2ActorTasksActorTaskIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorTasksActorTaskIdRunsLastDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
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
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.put(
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

export function getDeleteV2ActorTasksActorTaskIdRunsLastDatasetKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset', 'DELETE'] as const
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastDataset<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorTasksActorTaskIdRunsLastDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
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
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.delete(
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

export function getGetV2ActorTasksActorTaskIdRunsLastDatasetItemsKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset/items', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.dataset.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.dataset.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsLastDatasetItemsKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset/items', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['items']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastDatasetItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['items']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['items']['post']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['dataset']['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['dataset']['items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last.dataset.items.post(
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

export function getGetV2ActorTasksActorTaskIdRunsLastDatasetStatisticsKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/dataset/statistics', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastDatasetStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastDatasetStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.dataset.statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastDatasetStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['dataset']['statistics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['dataset']['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastDatasetStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['dataset']['statistics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last.dataset.statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['key-value-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['key-value-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store', 'PUT'] as const
}

export function usePutV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['put']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'key-value-store'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store', 'DELETE'] as const
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['delete']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'key-value-store'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/keys', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['key-value-store'].keys.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeys<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['keys']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['keys']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['key-value-store'].keys.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['key-value-store'].records.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecords<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['key-value-store']['records']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['key-value-store']['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['key-value-store'].records.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
) {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    params,
    params2,
  ] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['key-value-store'].records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['key-value-store'].records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    'PUT',
  ] as const
}

export function usePutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['put']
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
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['key-value-store'].records(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    'POST',
  ] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['post']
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
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['key-value-store'].records(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/key-value-store/records/{recordKey}',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2ActorTasksActorTaskIdRunsLastKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['key-value-store']['records']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['key-value-store']['records']
          >['delete']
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
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['key-value-store']['records']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['key-value-store'].records(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastRequestQueueKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['request-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['request-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue', 'PUT'] as const
}

export function usePutV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorTasksActorTaskIdRunsLastRequestQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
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
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'request-queue'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue', 'DELETE'] as const
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['delete']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'request-queue'
        ].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastRequestQueueHeadKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/head', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastRequestQueueHead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueHeadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['request-queue'].head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastRequestQueueHead<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['head']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueHeadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['request-queue'].head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/head/lock', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['lock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['head']['lock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['head']['lock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastRequestQueueHeadLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['head']['lock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['head']['lock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['head']['lock']['post']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['head']['lock']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['head']['lock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'request-queue'
        ].head.lock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
) {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests', params] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['request-queue'].requests.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        (typeof client.v2)['actor-tasks']
      >['runs']['last']['request-queue']['requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-tasks'](params).runs.last['request-queue'].requests.get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsKey() {
  return ['v2', '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests', 'POST'] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['post']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'request-queue'
        ].requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/batch',
    'POST',
  ] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['post']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'request-queue'
        ].requests.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/batch',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['batch']['delete']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['batch']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['batch']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'request-queue'
        ].requests.batch.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/unlock',
    'POST',
  ] as const
}

export function usePostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2)['actor-tasks']
        >['runs']['last']['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsUnlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']['unlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-tasks']
          >['runs']['last']['request-queue']['requests']['unlock']['post']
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
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['unlock']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']['unlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params).runs.last[
          'request-queue'
        ].requests.unlock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdKey(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
) {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}',
    params,
    params2,
  ] as const
}

export function useGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['request-queue'].requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['request-queue'].requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}',
    'PUT',
  ] as const
}

export function usePutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['put']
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
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['request-queue'].requests(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['delete']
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
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['request-queue'].requests(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}/lock',
    'PUT',
  ] as const
}

export function usePutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['put']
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
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['lock']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['lock']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['request-queue'].requests(params2)
          .lock.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockKey() {
  return [
    'v2',
    '/v2/actor-tasks/{actorTaskId}/runs/last/request-queue/requests/{requestId}/lock',
    'DELETE',
  ] as const
}

export function useDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-tasks']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-tasks']>['runs']['last']['request-queue']['requests']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteV2ActorTasksActorTaskIdRunsLastRequestQueueRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<
                (typeof client.v2)['actor-tasks']
              >['runs']['last']['request-queue']['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-tasks']
            >['runs']['last']['request-queue']['requests']
          >['lock']['delete']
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
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['lock']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.v2)['actor-tasks']
                >['runs']['last']['request-queue']['requests']
              >['lock']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-tasks'](params)
          .runs.last['request-queue'].requests(params2)
          .lock.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorRunsKey(
  options?: Parameters<(typeof client.v2)['actor-runs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actor-runs', keyArgs] as const
}

export function useGetV2ActorRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['actor-runs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRuns<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['actor-runs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['actor-runs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actor-runs/{runId}', params, keyArgs] as const
}

export function useGetV2ActorRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorRunsRunIdKey() {
  return ['v2', '/v2/actor-runs/{runId}', 'PUT'] as const
}

export function usePutV2ActorRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorRunsRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorRunsRunIdKey() {
  return ['v2', '/v2/actor-runs/{runId}', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorRunsRunIdAbortKey() {
  return ['v2', '/v2/actor-runs/{runId}/abort', 'POST'] as const
}

export function usePostV2ActorRunsRunIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['abort']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).abort.post(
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

export function getPostV2ActorRunsRunIdMetamorphKey() {
  return ['v2', '/v2/actor-runs/{runId}/metamorph', 'POST'] as const
}

export function usePostV2ActorRunsRunIdMetamorph<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdMetamorphKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']>[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['metamorph']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).metamorph.post(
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

export function getPostV2ActorRunsRunIdRebootKey() {
  return ['v2', '/v2/actor-runs/{runId}/reboot', 'POST'] as const
}

export function usePostV2ActorRunsRunIdReboot<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdRebootKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['reboot']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).reboot.post(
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

export function getPostV2ActorRunsRunIdResurrectKey() {
  return ['v2', '/v2/actor-runs/{runId}/resurrect', 'POST'] as const
}

export function usePostV2ActorRunsRunIdResurrect<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdResurrectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['resurrect']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).resurrect.post(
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

export function getPostV2ActorRunsRunIdChargeKey() {
  return ['v2', '/v2/actor-runs/{runId}/charge', 'POST'] as const
}

export function usePostV2ActorRunsRunIdCharge<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdChargeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[0]
        options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[0]
            options: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['charge']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).charge.post(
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

export function getGetV2ActorRunsRunIdDatasetKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/dataset', params] as const
}

export function useGetV2ActorRunsRunIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdDatasetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params).dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdDatasetKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params).dataset.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorRunsRunIdDatasetKey() {
  return ['v2', '/v2/actor-runs/{runId}/dataset', 'PUT'] as const
}

export function usePutV2ActorRunsRunIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorRunsRunIdDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).dataset.put(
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

export function getDeleteV2ActorRunsRunIdDatasetKey() {
  return ['v2', '/v2/actor-runs/{runId}/dataset', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunIdDataset<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdDatasetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['dataset']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).dataset.delete(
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

export function getGetV2ActorRunsRunIdDatasetItemsKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/dataset/items', params] as const
}

export function useGetV2ActorRunsRunIdDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params).dataset.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdDatasetItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params).dataset.items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorRunsRunIdDatasetItemsKey() {
  return ['v2', '/v2/actor-runs/{runId}/dataset/items', 'POST'] as const
}

export function usePostV2ActorRunsRunIdDatasetItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdDatasetItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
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
              ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['dataset']['items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params).dataset.items.post(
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

export function getGetV2ActorRunsRunIdDatasetStatisticsKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/dataset/statistics', params] as const
}

export function useGetV2ActorRunsRunIdDatasetStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdDatasetStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params).dataset.statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdDatasetStatistics<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdDatasetStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['dataset']['statistics']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params).dataset.statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdKeyValueStoreKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store', params] as const
}

export function useGetV2ActorRunsRunIdKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['key-value-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['key-value-store'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorRunsRunIdKeyValueStoreKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store', 'PUT'] as const
}

export function usePutV2ActorRunsRunIdKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorRunsRunIdKeyValueStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']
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
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)['key-value-store'].put(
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

export function getDeleteV2ActorRunsRunIdKeyValueStoreKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunIdKeyValueStore<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdKeyValueStoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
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
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)['key-value-store'].delete(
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

export function getGetV2ActorRunsRunIdKeyValueStoreKeysKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/keys', params] as const
}

export function useGetV2ActorRunsRunIdKeyValueStoreKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['key-value-store'].keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdKeyValueStoreKeys<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreKeysKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['keys']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['key-value-store'].keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdKeyValueStoreRecordsKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records', params] as const
}

export function useGetV2ActorRunsRunIdKeyValueStoreRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreRecordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['key-value-store'].records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdKeyValueStoreRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreRecordsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['key-value-store'].records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
) {
  return [
    'v2',
    '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}',
    params,
    params2,
  ] as const
}

export function useGetV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['key-value-store'].records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['key-value-store'].records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}', 'PUT'] as const
}

export function usePutV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['put']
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
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['key-value-store'].records(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}', 'POST'] as const
}

export function usePostV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['post']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['post']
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
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['key-value-store'].records(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey() {
  return ['v2', '/v2/actor-runs/{runId}/key-value-store/records/{recordKey}', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdKeyValueStoreRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['key-value-store']['records']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['key-value-store'].records(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdRequestQueueKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/request-queue', params] as const
}

export function useGetV2ActorRunsRunIdRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['request-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['request-queue'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorRunsRunIdRequestQueueKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue', 'PUT'] as const
}

export function usePutV2ActorRunsRunIdRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorRunsRunIdRequestQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']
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
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)['request-queue'].put(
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

export function getDeleteV2ActorRunsRunIdRequestQueueKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunIdRequestQueue<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdRequestQueueKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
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
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)['request-queue'].delete(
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

export function getGetV2ActorRunsRunIdRequestQueueRequestsKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests', params] as const
}

export function useGetV2ActorRunsRunIdRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['request-queue'].requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueRequestsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['request-queue'].requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests', 'POST'] as const
}

export function usePostV2ActorRunsRunIdRequestQueueRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdRequestQueueRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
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
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)[
          'request-queue'
        ].requests.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsBatchKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/batch', 'POST'] as const
}

export function usePostV2ActorRunsRunIdRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdRequestQueueRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['post']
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
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)[
          'request-queue'
        ].requests.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsBatchKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/batch', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunIdRequestQueueRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['batch']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['batch']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdRequestQueueRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['batch']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['batch']['delete']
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
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['batch']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['batch']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)[
          'request-queue'
        ].requests.batch.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ActorRunsRunIdRequestQueueRequestsUnlockKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/unlock', 'POST'] as const
}

export function usePostV2ActorRunsRunIdRequestQueueRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']['unlock']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['unlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['unlock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdRequestQueueRequestsUnlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2)['actor-runs']
            >['request-queue']['requests']['unlock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.v2)['actor-runs']
          >['request-queue']['requests']['unlock']['post']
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
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['unlock']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2)['actor-runs']
              >['request-queue']['requests']['unlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)[
          'request-queue'
        ].requests.unlock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdRequestQueueRequestsRequestIdKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
) {
  return [
    'v2',
    '/v2/actor-runs/{runId}/request-queue/requests/{requestId}',
    params,
    params2,
  ] as const
}

export function useGetV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['request-queue'].requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['request-queue'].requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}', 'PUT'] as const
}

export function usePutV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['put']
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
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['request-queue'].requests(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunIdRequestQueueRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['delete']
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
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['request-queue'].requests(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdLockKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}/lock', 'PUT'] as const
}

export function usePutV2ActorRunsRunIdRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2ActorRunsRunIdRequestQueueRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['put']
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
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['lock']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['lock']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['request-queue'].requests(params2)
          .lock.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/requests/{requestId}/lock', 'DELETE'] as const
}

export function useDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
        >['lock']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorRunsRunIdRequestQueueRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
          >['lock']['delete']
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
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['lock']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['requests']
              >['lock']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)
          ['request-queue'].requests(params2)
          .lock.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdRequestQueueHeadKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/head', params] as const
}

export function useGetV2ActorRunsRunIdRequestQueueHead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueHeadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['request-queue'].head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdRequestQueueHead<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdRequestQueueHeadKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-runs'](params)['request-queue'].head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2ActorRunsRunIdRequestQueueHeadLockKey() {
  return ['v2', '/v2/actor-runs/{runId}/request-queue/head/lock', 'POST'] as const
}

export function usePostV2ActorRunsRunIdRequestQueueHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorRunsRunIdRequestQueueHeadLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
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
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['actor-runs']>['request-queue']['head']['lock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-runs'](params)[
          'request-queue'
        ].head.lock.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2ActorRunsRunIdLogKey(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
) {
  return ['v2', '/v2/actor-runs/{runId}/log', params] as const
}

export function useGetV2ActorRunsRunIdLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorRunsRunIdLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-runs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorRunsRunIdLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-runs']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-runs'](params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorBuildsKey() {
  return ['v2', '/v2/actor-builds'] as const
}

export function useGetV2ActorBuilds<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['actor-builds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ActorBuildsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-builds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorBuilds<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['actor-builds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2ActorBuildsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['actor-builds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-builds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorBuildsBuildIdKey(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/actor-builds/{buildId}', params, keyArgs] as const
}

export function useGetV2ActorBuildsBuildId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorBuildsBuildIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-builds'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorBuildsBuildId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorBuildsBuildIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-builds'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2ActorBuildsBuildIdKey() {
  return ['v2', '/v2/actor-builds/{buildId}', 'DELETE'] as const
}

export function useDeleteV2ActorBuildsBuildId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2ActorBuildsBuildIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-builds'](params).delete(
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

export function getPostV2ActorBuildsBuildIdAbortKey() {
  return ['v2', '/v2/actor-builds/{buildId}/abort', 'POST'] as const
}

export function usePostV2ActorBuildsBuildIdAbort<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ActorBuildsBuildIdAbortKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['abort']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['actor-builds'](params).abort.post(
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

export function getGetV2ActorBuildsBuildIdLogKey(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
) {
  return ['v2', '/v2/actor-builds/{buildId}/log', params] as const
}

export function useGetV2ActorBuildsBuildIdLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorBuildsBuildIdLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-builds'](params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorBuildsBuildIdLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorBuildsBuildIdLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-builds'](params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorBuildsBuildIdOpenapiJsonKey(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
) {
  return ['v2', '/v2/actor-builds/{buildId}/openapi.json', params] as const
}

export function useGetV2ActorBuildsBuildIdOpenapiJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorBuildsBuildIdOpenapiJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-builds'](params)['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorBuildsBuildIdOpenapiJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-builds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorBuildsBuildIdOpenapiJsonKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-builds']>['openapi.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-builds'](params)['openapi.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorOauthAccountsConnectionIdAccountsKey(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
) {
  return ['v2', '/v2/actor-oauth-accounts/{connectionId}/accounts', params] as const
}

export function useGetV2ActorOauthAccountsConnectionIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorOauthAccountsConnectionIdAccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-oauth-accounts'](params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorOauthAccountsConnectionIdAccounts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorOauthAccountsConnectionIdAccountsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['accounts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['actor-oauth-accounts'](params).accounts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2ActorOauthAccountsAccountIdKey(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
) {
  return ['v2', '/v2/actor-oauth-accounts/{accountId}', params] as const
}

export function useGetV2ActorOauthAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorOauthAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-oauth-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2ActorOauthAccountsAccountId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['actor-oauth-accounts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2ActorOauthAccountsAccountIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['actor-oauth-accounts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['actor-oauth-accounts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2KeyValueStoresKey(
  options?: Parameters<(typeof client.v2)['key-value-stores']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/key-value-stores', keyArgs] as const
}

export function useGetV2KeyValueStores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['key-value-stores']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KeyValueStores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['key-value-stores']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['key-value-stores']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2KeyValueStoresKey() {
  return ['v2', '/v2/key-value-stores', 'POST'] as const
}

export function usePostV2KeyValueStores<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['key-value-stores']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['key-value-stores']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v2)['key-value-stores']['post']>[0]
      options?: Parameters<(typeof client.v2)['key-value-stores']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2KeyValueStoresKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['key-value-stores']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v2)['key-value-stores']['post']>[0]
        options?: Parameters<(typeof client.v2)['key-value-stores']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v2)['key-value-stores']['post']>[0]
            options?: Parameters<(typeof client.v2)['key-value-stores']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['key-value-stores'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2KeyValueStoresStoreIdKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
) {
  return ['v2', '/v2/key-value-stores/{storeId}', params] as const
}

export function useGetV2KeyValueStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KeyValueStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2KeyValueStoresStoreIdKey() {
  return ['v2', '/v2/key-value-stores/{storeId}', 'PUT'] as const
}

export function usePutV2KeyValueStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2KeyValueStoresStoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['key-value-stores'](params).put(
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

export function getDeleteV2KeyValueStoresStoreIdKey() {
  return ['v2', '/v2/key-value-stores/{storeId}', 'DELETE'] as const
}

export function useDeleteV2KeyValueStoresStoreId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2KeyValueStoresStoreIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['key-value-stores'](params).delete(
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

export function getGetV2KeyValueStoresStoreIdKeysKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/key-value-stores/{storeId}/keys', params, keyArgs] as const
}

export function useGetV2KeyValueStoresStoreIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KeyValueStoresStoreIdKeys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdKeysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['keys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params).keys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2KeyValueStoresStoreIdRecordsKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/key-value-stores/{storeId}/records', params, keyArgs] as const
}

export function useGetV2KeyValueStoresStoreIdRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['key-value-stores'](params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KeyValueStoresStoreIdRecords<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdRecordsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['key-value-stores'](params).records.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2KeyValueStoresStoreIdRecordsRecordKeyKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: Parameters<
    ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/key-value-stores/{storeId}/records/{recordKey}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdRecordsRecordKeyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params)
          .records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2KeyValueStoresStoreIdRecordsRecordKeyKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params)
          .records(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2KeyValueStoresStoreIdRecordsRecordKeyKey() {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', 'PUT'] as const
}

export function usePutV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2KeyValueStoresStoreIdRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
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
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['key-value-stores'](params)
          .records(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2KeyValueStoresStoreIdRecordsRecordKeyKey() {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', 'POST'] as const
}

export function usePostV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2KeyValueStoresStoreIdRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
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
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['key-value-stores'](params)
          .records(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2KeyValueStoresStoreIdRecordsRecordKeyKey() {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', 'DELETE'] as const
}

export function useDeleteV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2KeyValueStoresStoreIdRecordsRecordKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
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
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['key-value-stores'](params)
          .records(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadV2KeyValueStoresStoreIdRecordsRecordKeyKey(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
) {
  return ['v2', '/v2/key-value-stores/{storeId}/records/{recordKey}', params, params2] as const
}

export function useHeadV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV2KeyValueStoresStoreIdRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params)
          .records(params2)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadV2KeyValueStoresStoreIdRecordsRecordKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['key-value-stores']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['key-value-stores']>['records']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV2KeyValueStoresStoreIdRecordsRecordKeyKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['key-value-stores']>['records']>['head']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['key-value-stores'](params)
          .records(params2)
          .head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DatasetsKey(options?: Parameters<typeof client.v2.datasets.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/datasets', keyArgs] as const
}

export function useGetV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.datasets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.datasets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DatasetsKey() {
  return ['v2', '/v2/datasets', 'POST'] as const
}

export function usePostV2Datasets<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.datasets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.datasets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v2.datasets.post>[0]
      options?: Parameters<typeof client.v2.datasets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DatasetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.datasets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v2.datasets.post>[0]
        options?: Parameters<typeof client.v2.datasets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v2.datasets.post>[0]
            options?: Parameters<typeof client.v2.datasets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.datasets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DatasetsDatasetIdKey(params: Parameters<typeof client.v2.datasets>[0]) {
  return ['v2', '/v2/datasets/{datasetId}', params] as const
}

export function useGetV2DatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsDatasetIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2DatasetsDatasetIdKey() {
  return ['v2', '/v2/datasets/{datasetId}', 'PUT'] as const
}

export function usePutV2DatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2DatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.datasets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.datasets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2DatasetsDatasetIdKey() {
  return ['v2', '/v2/datasets/{datasetId}', 'DELETE'] as const
}

export function useDeleteV2DatasetsDatasetId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2DatasetsDatasetIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.datasets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.datasets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2DatasetsDatasetIdItemsKey(
  params: Parameters<typeof client.v2.datasets>[0],
) {
  return ['v2', '/v2/datasets/{datasetId}/items', params] as const
}

export function useGetV2DatasetsDatasetIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsDatasetIdItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DatasetsDatasetIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsDatasetIdItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2DatasetsDatasetIdItemsKey() {
  return ['v2', '/v2/datasets/{datasetId}/items', 'POST'] as const
}

export function usePostV2DatasetsDatasetIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2DatasetsDatasetIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.datasets(params).items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getHeadV2DatasetsDatasetIdItemsKey(
  params: Parameters<typeof client.v2.datasets>[0],
) {
  return ['v2', '/v2/datasets/{datasetId}/items', params] as const
}

export function useHeadV2DatasetsDatasetIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV2DatasetsDatasetIdItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).items.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableHeadV2DatasetsDatasetIdItems<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['items']['head']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getHeadV2DatasetsDatasetIdItemsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['items']['head']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).items.head(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2DatasetsDatasetIdStatisticsKey(
  params: Parameters<typeof client.v2.datasets>[0],
) {
  return ['v2', '/v2/datasets/{datasetId}/statistics', params] as const
}

export function useGetV2DatasetsDatasetIdStatistics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsDatasetIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2DatasetsDatasetIdStatistics<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.datasets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.datasets>['statistics']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2DatasetsDatasetIdStatisticsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.datasets>['statistics']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.datasets(params).statistics.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2RequestQueuesKey(
  options?: Parameters<(typeof client.v2)['request-queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/request-queues', keyArgs] as const
}

export function useGetV2RequestQueues<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['request-queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2RequestQueues<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['request-queues']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['request-queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2RequestQueuesKey() {
  return ['v2', '/v2/request-queues', 'POST'] as const
}

export function usePostV2RequestQueues<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['request-queues']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['request-queues']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v2)['request-queues']['post']>[0]
      options?: Parameters<(typeof client.v2)['request-queues']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2RequestQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['request-queues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v2)['request-queues']['post']>[0]
        options?: Parameters<(typeof client.v2)['request-queues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v2)['request-queues']['post']>[0]
            options?: Parameters<(typeof client.v2)['request-queues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2RequestQueuesQueueIdKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
) {
  return ['v2', '/v2/request-queues/{queueId}', params] as const
}

export function useGetV2RequestQueuesQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2RequestQueuesQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2RequestQueuesQueueIdKey() {
  return ['v2', '/v2/request-queues/{queueId}', 'PUT'] as const
}

export function usePutV2RequestQueuesQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2RequestQueuesQueueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2RequestQueuesQueueIdKey() {
  return ['v2', '/v2/request-queues/{queueId}', 'DELETE'] as const
}

export function useDeleteV2RequestQueuesQueueId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2RequestQueuesQueueIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params).delete(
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

export function getPostV2RequestQueuesQueueIdRequestsBatchKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/batch', 'POST'] as const
}

export function usePostV2RequestQueuesQueueIdRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2RequestQueuesQueueIdRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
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
              ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params).requests.batch.post(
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

export function getDeleteV2RequestQueuesQueueIdRequestsBatchKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/batch', 'DELETE'] as const
}

export function useDeleteV2RequestQueuesQueueIdRequestsBatch<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2RequestQueuesQueueIdRequestsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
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
              ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['request-queues']>['requests']['batch']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params).requests.batch.delete(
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

export function getPostV2RequestQueuesQueueIdRequestsUnlockKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/unlock', 'POST'] as const
}

export function usePostV2RequestQueuesQueueIdRequestsUnlock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2RequestQueuesQueueIdRequestsUnlockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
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
              ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['request-queues']>['requests']['unlock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params).requests.unlock.post(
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

export function getGetV2RequestQueuesQueueIdRequestsKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/request-queues/{queueId}/requests', params, keyArgs] as const
}

export function useGetV2RequestQueuesQueueIdRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['request-queues'](params).requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2RequestQueuesQueueIdRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdRequestsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2['request-queues'](params).requests.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2RequestQueuesQueueIdRequestsKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests', 'POST'] as const
}

export function usePostV2RequestQueuesQueueIdRequests<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2RequestQueuesQueueIdRequestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']['post']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['requests']['post']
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
              ReturnType<(typeof client.v2)['request-queues']>['requests']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2)['request-queues']>['requests']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params).requests.post(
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

export function getGetV2RequestQueuesQueueIdRequestsRequestIdKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
) {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}', params, params2] as const
}

export function useGetV2RequestQueuesQueueIdRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'](params)
          .requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2RequestQueuesQueueIdRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdRequestsRequestIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'](params)
          .requests(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2RequestQueuesQueueIdRequestsRequestIdKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}', 'PUT'] as const
}

export function usePutV2RequestQueuesQueueIdRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2RequestQueuesQueueIdRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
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
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params)
          .requests(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2RequestQueuesQueueIdRequestsRequestIdKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}', 'DELETE'] as const
}

export function useDeleteV2RequestQueuesQueueIdRequestsRequestId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2RequestQueuesQueueIdRequestsRequestIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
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
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params)
          .requests(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2RequestQueuesQueueIdHeadKey(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/request-queues/{queueId}/head', params, keyArgs] as const
}

export function useGetV2RequestQueuesQueueIdHead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdHeadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'](params).head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2RequestQueuesQueueIdHead<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2RequestQueuesQueueIdHeadKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['request-queues'](params).head.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2RequestQueuesQueueIdHeadLockKey() {
  return ['v2', '/v2/request-queues/{queueId}/head/lock', 'POST'] as const
}

export function usePostV2RequestQueuesQueueIdHeadLock<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2RequestQueuesQueueIdHeadLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
        >[0]
        options: Parameters<
          ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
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
              ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client.v2)['request-queues']>['head']['lock']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params).head.lock.post(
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

export function getPutV2RequestQueuesQueueIdRequestsRequestIdLockKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}/lock', 'PUT'] as const
}

export function usePutV2RequestQueuesQueueIdRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2RequestQueuesQueueIdRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['put']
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
              ReturnType<
                ReturnType<(typeof client.v2)['request-queues']>['requests']
              >['lock']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['request-queues']>['requests']
              >['lock']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params)
          .requests(params2)
          .lock.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2RequestQueuesQueueIdRequestsRequestIdLockKey() {
  return ['v2', '/v2/request-queues/{queueId}/requests/{requestId}/lock', 'DELETE'] as const
}

export function useDeleteV2RequestQueuesQueueIdRequestsRequestIdLock<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['request-queues']>[0],
  params2: Parameters<ReturnType<(typeof client.v2)['request-queues']>['requests']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['request-queues']>['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2RequestQueuesQueueIdRequestsRequestIdLockKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2)['request-queues']>['requests']
            >['lock']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2)['request-queues']>['requests']>['lock']['delete']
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
              ReturnType<
                ReturnType<(typeof client.v2)['request-queues']>['requests']
              >['lock']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2)['request-queues']>['requests']
              >['lock']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['request-queues'](params)
          .requests(params2)
          .lock.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2WebhooksKey() {
  return ['v2', '/v2/webhooks'] as const
}

export function useGetV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2WebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.webhooks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2WebhooksKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.webhooks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2WebhooksKey() {
  return ['v2', '/v2/webhooks', 'POST'] as const
}

export function usePostV2Webhooks<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.webhooks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.webhooks.post>[0]
      options?: Parameters<typeof client.v2.webhooks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WebhooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.webhooks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.webhooks.post>[0]
        options?: Parameters<typeof client.v2.webhooks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.webhooks.post>[0]
            options?: Parameters<typeof client.v2.webhooks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.webhooks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2WebhooksWebhookIdKey(params: Parameters<typeof client.v2.webhooks>[0]) {
  return ['v2', '/v2/webhooks/{webhookId}', params] as const
}

export function useGetV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksWebhookIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2WebhooksWebhookIdKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'PUT'] as const
}

export function usePutV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2WebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.webhooks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2WebhooksWebhookIdKey() {
  return ['v2', '/v2/webhooks/{webhookId}', 'DELETE'] as const
}

export function useDeleteV2WebhooksWebhookId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2WebhooksWebhookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.webhooks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2WebhooksWebhookIdTestKey() {
  return ['v2', '/v2/webhooks/{webhookId}/test', 'POST'] as const
}

export function usePostV2WebhooksWebhookIdTest<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['test']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2WebhooksWebhookIdTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.webhooks>['test']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.webhooks(params).test.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2WebhooksWebhookIdDispatchesKey(
  params: Parameters<typeof client.v2.webhooks>[0],
) {
  return ['v2', '/v2/webhooks/{webhookId}/dispatches', params] as const
}

export function useGetV2WebhooksWebhookIdDispatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksWebhookIdDispatchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks(params).dispatches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WebhooksWebhookIdDispatches<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.webhooks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhooksWebhookIdDispatchesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.webhooks>['dispatches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.webhooks(params).dispatches.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2WebhookDispatchesKey() {
  return ['v2', '/v2/webhook-dispatches'] as const
}

export function useGetV2WebhookDispatches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['webhook-dispatches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhookDispatchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['webhook-dispatches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WebhookDispatches<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['webhook-dispatches']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhookDispatchesKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['webhook-dispatches']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['webhook-dispatches'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2WebhookDispatchesDispatchIdKey(
  params: Parameters<(typeof client.v2)['webhook-dispatches']>[0],
) {
  return ['v2', '/v2/webhook-dispatches/{dispatchId}', params] as const
}

export function useGetV2WebhookDispatchesDispatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['webhook-dispatches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhookDispatchesDispatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['webhook-dispatches'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2WebhookDispatchesDispatchId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2)['webhook-dispatches']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2WebhookDispatchesDispatchIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2)['webhook-dispatches']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['webhook-dispatches'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2SchedulesKey() {
  return ['v2', '/v2/schedules'] as const
}

export function useGetV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SchedulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.schedules.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2SchedulesKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2SchedulesKey() {
  return ['v2', '/v2/schedules', 'POST'] as const
}

export function usePostV2Schedules<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.schedules.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.schedules.post>[0]
      options?: Parameters<typeof client.v2.schedules.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SchedulesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.schedules.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.schedules.post>[0]
        options?: Parameters<typeof client.v2.schedules.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.schedules.post>[0]
            options?: Parameters<typeof client.v2.schedules.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.schedules.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SchedulesScheduleIdKey(params: Parameters<typeof client.v2.schedules>[0]) {
  return ['v2', '/v2/schedules/{scheduleId}', params] as const
}

export function useGetV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SchedulesScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.schedules>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SchedulesScheduleIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2SchedulesScheduleIdKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'PUT'] as const
}

export function usePutV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.schedules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.schedules>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2SchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.schedules>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.schedules>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.schedules>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.schedules>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.schedules(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2SchedulesScheduleIdKey() {
  return ['v2', '/v2/schedules/{scheduleId}', 'DELETE'] as const
}

export function useDeleteV2SchedulesScheduleId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2SchedulesScheduleIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.schedules>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.schedules(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2SchedulesScheduleIdInvokeKey() {
  return ['v2', '/v2/schedules/{scheduleId}/invoke', 'POST'] as const
}

export function usePostV2SchedulesScheduleIdInvoke<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['invoke']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['invoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2SchedulesScheduleIdInvokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['invoke']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.schedules>['invoke']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.schedules(params).invoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2SchedulesScheduleIdLogKey(
  params: Parameters<typeof client.v2.schedules>[0],
) {
  return ['v2', '/v2/schedules/{scheduleId}/log', params] as const
}

export function useGetV2SchedulesScheduleIdLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.schedules>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SchedulesScheduleIdLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules(params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2SchedulesScheduleIdLog<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.schedules>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.schedules>['log']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2SchedulesScheduleIdLogKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.schedules>['log']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.schedules(params).log.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2StoreKey(options?: Parameters<typeof client.v2.store.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/store', keyArgs] as const
}

export function useGetV2Store<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.store.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.store.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2StoreKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.store.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2Store<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.store.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.store.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2StoreKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.store.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.store.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2LogsBuildOrRunIdKey(
  params: Parameters<typeof client.v2.logs>[0],
  options?: Parameters<ReturnType<typeof client.v2.logs>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/logs/{buildOrRunId}', params, keyArgs] as const
}

export function useGetV2LogsBuildOrRunId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LogsBuildOrRunIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2LogsBuildOrRunId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.logs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.logs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2LogsBuildOrRunIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.logs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.logs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UsersUserIdKey(params: Parameters<typeof client.v2.users>[0]) {
  return ['v2', '/v2/users/{userId}', params] as const
}

export function useGetV2UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UsersUserId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UsersMeKey() {
  return ['v2', '/v2/users/me'] as const
}

export function useGetV2UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UsersMe<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.me.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UsersMeKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.users.me.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.me.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UsersMeUsageMonthlyKey(
  options?: Parameters<typeof client.v2.users.me.usage.monthly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/users/me/usage/monthly', keyArgs] as const
}

export function useGetV2UsersMeUsageMonthly<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.me.usage.monthly.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersMeUsageMonthlyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.me.usage.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UsersMeUsageMonthly<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.me.usage.monthly.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersMeUsageMonthlyKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.users.me.usage.monthly.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.me.usage.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UsersMeLimitsKey() {
  return ['v2', '/v2/users/me/limits'] as const
}

export function useGetV2UsersMeLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.me.limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UsersMeLimitsKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.me.limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UsersMeLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.users.me.limits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2UsersMeLimitsKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users.me.limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UsersMeLimitsKey() {
  return ['v2', '/v2/users/me/limits', 'PUT'] as const
}

export function usePutV2UsersMeLimits<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.users.me.limits.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.users.me.limits.put>[0]
      options?: Parameters<typeof client.v2.users.me.limits.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UsersMeLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.users.me.limits.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.users.me.limits.put>[0]
        options?: Parameters<typeof client.v2.users.me.limits.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.users.me.limits.put>[0]
            options?: Parameters<typeof client.v2.users.me.limits.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.users.me.limits.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2UsersUserIdUsageMonthlyKey(
  params: Parameters<typeof client.v2.users>[0],
  options?: Parameters<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/users/{userId}/usage/monthly', params, keyArgs] as const
}

export function useGetV2UsersUserIdUsageMonthly<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdUsageMonthlyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).usage.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UsersUserIdUsageMonthly<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdUsageMonthlyKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['usage']['monthly']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).usage.monthly.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2UsersUserIdLimitsKey(params: Parameters<typeof client.v2.users>[0]) {
  return ['v2', '/v2/users/{userId}/limits', params] as const
}

export function useGetV2UsersUserIdLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2UsersUserIdLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.users>['limits']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2UsersUserIdLimitsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.users(params).limits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2UsersUserIdLimitsKey() {
  return ['v2', '/v2/users/{userId}/limits', 'PUT'] as const
}

export function usePutV2UsersUserIdLimits<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.users>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2UsersUserIdLimitsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.users>['limits']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.users>['limits']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.users(params).limits.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2IntegrationsGitKey() {
  return ['v2', '/v2/integrations/git'] as const
}

export function useGetV2IntegrationsGit<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.integrations.git.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.integrations.git.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.integrations.git.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2IntegrationsGitKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.integrations.git.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.integrations.git.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2IntegrationsGit<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.integrations.git.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.integrations.git.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.integrations.git.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2IntegrationsGitKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.integrations.git.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.integrations.git.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2IntegrationsGitProviderIdCreateRepoKey() {
  return ['v2', '/v2/integrations/git/{providerId}/create-repo', 'POST'] as const
}

export function usePostV2IntegrationsGitProviderIdCreateRepo<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.integrations.git>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.integrations.git>['create-repo']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2IntegrationsGitProviderIdCreateRepoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.integrations.git>['create-repo']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.v2.integrations.git>['create-repo']['post']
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
              ReturnType<typeof client.v2.integrations.git>['create-repo']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.integrations.git>['create-repo']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.integrations
          .git(params)
          ['create-repo'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2IntegrationsGitProviderIdRegisterDeploymentKeyKey() {
  return ['v2', '/v2/integrations/git/{providerId}/register-deployment-key', 'POST'] as const
}

export function usePostV2IntegrationsGitProviderIdRegisterDeploymentKey<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.integrations.git>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2IntegrationsGitProviderIdRegisterDeploymentKeyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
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
              ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.integrations.git>['register-deployment-key']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.integrations
          .git(params)
          ['register-deployment-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2BrowserInfoKey() {
  return ['v2', '/v2/browser-info'] as const
}

export function useGetV2BrowserInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['browser-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2BrowserInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['browser-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2BrowserInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2)['browser-info']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2BrowserInfoKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['browser-info']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2['browser-info'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2BrowserInfoKey() {
  return ['v2', '/v2/browser-info', 'PUT'] as const
}

export function usePutV2BrowserInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v2)['browser-info']['put']>[0]
      options?: Parameters<(typeof client.v2)['browser-info']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2BrowserInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['browser-info']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v2)['browser-info']['put']>[0]
        options?: Parameters<(typeof client.v2)['browser-info']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v2)['browser-info']['put']>[0]
            options?: Parameters<(typeof client.v2)['browser-info']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['browser-info'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2BrowserInfoKey() {
  return ['v2', '/v2/browser-info', 'POST'] as const
}

export function usePostV2BrowserInfo<
  TError = Exclude<Awaited<ReturnType<(typeof client.v2)['browser-info']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v2)['browser-info']['post']>[0]
      options?: Parameters<(typeof client.v2)['browser-info']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2BrowserInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['browser-info']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v2)['browser-info']['post']>[0]
        options?: Parameters<(typeof client.v2)['browser-info']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v2)['browser-info']['post']>[0]
            options?: Parameters<(typeof client.v2)['browser-info']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['browser-info'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2BrowserInfoKey() {
  return ['v2', '/v2/browser-info', 'DELETE'] as const
}

export function useDeleteV2BrowserInfo<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2)['browser-info']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2)['browser-info']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v2)['browser-info']['delete']>[0]
      options?: Parameters<(typeof client.v2)['browser-info']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2BrowserInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2)['browser-info']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v2)['browser-info']['delete']>[0]
        options?: Parameters<(typeof client.v2)['browser-info']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v2)['browser-info']['delete']>[0]
            options?: Parameters<(typeof client.v2)['browser-info']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2['browser-info'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ToolsEncodeAndSignKey() {
  return ['v2', '/v2/tools/encode-and-sign', 'POST'] as const
}

export function usePostV2ToolsEncodeAndSign<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.tools)['encode-and-sign']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.tools)['encode-and-sign']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[0]
      options?: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ToolsEncodeAndSignKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.tools)['encode-and-sign']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[0]
        options?: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[0]
            options?: Parameters<(typeof client.v2.tools)['encode-and-sign']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.tools['encode-and-sign'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2ToolsDecodeAndVerifyKey() {
  return ['v2', '/v2/tools/decode-and-verify', 'POST'] as const
}

export function usePostV2ToolsDecodeAndVerify<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.tools)['decode-and-verify']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.tools)['decode-and-verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[0]
      options?: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2ToolsDecodeAndVerifyKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.tools)['decode-and-verify']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[0]
        options?: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[0]
            options?: Parameters<(typeof client.v2.tools)['decode-and-verify']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.tools['decode-and-verify'].post(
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
