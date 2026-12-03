import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV2beta3Key() {
  return ['v2beta3'] as const
}

export function getGetV2beta3NameKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{name}', params, keyArgs] as const
}

export function useGetV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3NameKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2beta3NameKey() {
  return ['v2beta3', '/v2beta3/{name}', 'DELETE'] as const
}

export function useDeleteV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2beta3NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta3(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchV2beta3NameKey() {
  return ['v2beta3', '/v2beta3/{name}', 'PATCH'] as const
}

export function usePatchV2beta3Name<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta3>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchV2beta3NameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta3>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2beta3>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta3(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta3NameLocationsKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{name}/locations', params, keyArgs] as const
}

export function useGetV2beta3NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta3NameLocations<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['locations']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3NameLocationsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['locations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).locations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2beta3ParentQueuesKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{parent}/queues', params, keyArgs] as const
}

export function useGetV2beta3ParentQueues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3ParentQueuesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta3ParentQueues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3ParentQueuesKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).queues.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta3ParentQueuesKey() {
  return ['v2beta3', '/v2beta3/{parent}/queues', 'POST'] as const
}

export function usePostV2beta3ParentQueues<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2beta3ParentQueuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['queues']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['queues']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta3(params).queues.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2beta3ParentTasksKey(
  params: Parameters<typeof client.v2beta3>[0],
  options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2beta3', '/v2beta3/{parent}/tasks', params, keyArgs] as const
}

export function useGetV2beta3ParentTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3ParentTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2beta3ParentTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2beta3ParentTasksKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2beta3(params).tasks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2beta3ParentTasksKey() {
  return ['v2beta3', '/v2beta3/{parent}/tasks', 'POST'] as const
}

export function usePostV2beta3ParentTasks<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2beta3>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2beta3ParentTasksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2beta3>['tasks']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2beta3>['tasks']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2beta3(params).tasks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
