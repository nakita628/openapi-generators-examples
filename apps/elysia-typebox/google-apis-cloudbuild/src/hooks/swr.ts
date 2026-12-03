import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1alpha2Key() {
  return ['v1alpha2'] as const
}

export function getGetV1alpha2NameKey(params: Parameters<typeof client.v1alpha2>[0]) {
  return ['v1alpha2', '/v1alpha2/{name}', params] as const
}

export function useGetV1alpha2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1alpha2NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha2>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1alpha2NameKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha2(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1alpha2NameKey() {
  return ['v1alpha2', '/v1alpha2/{name}', 'DELETE'] as const
}

export function useDeleteV1alpha2Name<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1alpha2NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha2>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha2(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV1alpha2NameKey() {
  return ['v1alpha2', '/v1alpha2/{name}', 'PATCH'] as const
}

export function usePatchV1alpha2Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV1alpha2NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha2>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1alpha2(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1alpha2ParentWorkerPoolsKey(params: Parameters<typeof client.v1alpha2>[0]) {
  return ['v1alpha2', '/v1alpha2/{parent}/workerPools', params] as const
}

export function useGetV1alpha2ParentWorkerPools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha2ParentWorkerPoolsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha2(params).workerPools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1alpha2ParentWorkerPools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1alpha2ParentWorkerPoolsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1alpha2(params).workerPools.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1alpha2ParentWorkerPoolsKey() {
  return ['v1alpha2', '/v1alpha2/{parent}/workerPools', 'POST'] as const
}

export function usePostV1alpha2ParentWorkerPools<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1alpha2>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1alpha2ParentWorkerPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1alpha2>['workerPools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1alpha2>['workerPools']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .v1alpha2(params)
          .workerPools.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
