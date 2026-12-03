import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getBinKey() {
  return ['bin'] as const
}

export function getPostBinKey() {
  return ['bin', '/bin', 'POST'] as const
}

export function usePostBin<
  TError = Exclude<Awaited<ReturnType<typeof client.bin.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.bin.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.bin.post>[0]
      options?: Parameters<typeof client.bin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBinKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.bin.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.bin.post>[0]
        options?: Parameters<typeof client.bin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.bin.post>[0]
            options?: Parameters<typeof client.bin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.bin.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBinIdKey(params: Parameters<typeof client.bin>[0]) {
  return ['bin', '/bin/{id}', params] as const
}

export function useGetBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bin>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bin>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBinIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bin(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.bin>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>, { error: null }>['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.bin>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetBinIdKey(params) : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['get']>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bin(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutBinIdKey() {
  return ['bin', '/bin/{id}', 'PUT'] as const
}

export function usePutBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.bin>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bin>['put']>[0]
        options?: Parameters<ReturnType<typeof client.bin>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutBinIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['put']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bin>['put']>[0]
        options?: Parameters<ReturnType<typeof client.bin>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.bin>['put']>[0]
            options?: Parameters<ReturnType<typeof client.bin>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bin(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteBinIdKey() {
  return ['bin', '/bin/{id}', 'DELETE'] as const
}

export function useDeleteBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.bin>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bin>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.bin>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteBinIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.bin>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bin>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.bin>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.bin>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.bin>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bin(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchBinIdKey() {
  return ['bin', '/bin/{id}', 'PATCH'] as const
}

export function usePatchBinId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.bin>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bin>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.bin>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchBinIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client.bin>['patch']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.bin>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.bin>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.bin>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.bin>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bin(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
