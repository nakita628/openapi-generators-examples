import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getUuidKey() {
  return ['{uuid}'] as const
}

export function getGetIndexKey(options?: Parameters<typeof client.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['', '/', keyArgs] as const
}

export function useGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndexKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWR<Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'], TError>(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetIndexKey(clientOptions) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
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

export function getGetUuidKey(params: Parameters<typeof client>[0]) {
  return ['{uuid}', '/{uuid}', params] as const
}

export function useGetUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUuidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetUuidKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutUuidKey() {
  return ['{uuid}', '/{uuid}', 'PUT'] as const
}

export function usePutUuid<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['put']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['put']>[0]
        options?: Parameters<ReturnType<typeof client>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUuidKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['put']>[0]
        options?: Parameters<ReturnType<typeof client>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['put']>[0]
            options?: Parameters<ReturnType<typeof client>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUuidDtmfKey() {
  return ['{uuid}', '/{uuid}/dtmf', 'PUT'] as const
}

export function usePutUuidDtmf<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['dtmf']['put']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dtmf']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['dtmf']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['dtmf']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUuidDtmfKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['dtmf']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['dtmf']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['dtmf']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['dtmf']['put']>[0]
            options?: Parameters<ReturnType<typeof client>['dtmf']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).dtmf.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUuidStreamKey() {
  return ['{uuid}', '/{uuid}/stream', 'PUT'] as const
}

export function usePutUuidStream<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['stream']['put']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['stream']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['stream']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['stream']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUuidStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['stream']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['stream']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['stream']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['stream']['put']>[0]
            options?: Parameters<ReturnType<typeof client>['stream']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).stream.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUuidStreamKey() {
  return ['{uuid}', '/{uuid}/stream', 'DELETE'] as const
}

export function useDeleteUuidStream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client>['stream']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['stream']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['stream']['delete']>[0]
        options?: Parameters<ReturnType<typeof client>['stream']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUuidStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['stream']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['stream']['delete']>[0]
        options?: Parameters<ReturnType<typeof client>['stream']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client>['stream']['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['stream']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).stream.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutUuidTalkKey() {
  return ['{uuid}', '/{uuid}/talk', 'PUT'] as const
}

export function usePutUuidTalk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['talk']['put']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['talk']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['talk']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['talk']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutUuidTalkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['talk']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client>['talk']['put']>[0]
        options?: Parameters<ReturnType<typeof client>['talk']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client>['talk']['put']>[0]
            options?: Parameters<ReturnType<typeof client>['talk']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).talk.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteUuidTalkKey() {
  return ['{uuid}', '/{uuid}/talk', 'DELETE'] as const
}

export function useDeleteUuidTalk<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['talk']['delete']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['talk']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['talk']['delete']>[0]
        options?: Parameters<ReturnType<typeof client>['talk']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteUuidTalkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client>['talk']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['talk']['delete']>[0]
        options?: Parameters<ReturnType<typeof client>['talk']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client>['talk']['delete']>[0]
            options?: Parameters<ReturnType<typeof client>['talk']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).talk.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
