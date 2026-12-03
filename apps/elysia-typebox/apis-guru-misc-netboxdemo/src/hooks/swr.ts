import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCircuitsKey() {
  return ['circuits'] as const
}

export function getDcimKey() {
  return ['dcim'] as const
}

export function getExtrasKey() {
  return ['extras'] as const
}

export function getIpamKey() {
  return ['ipam'] as const
}

export function getSecretsKey() {
  return ['secrets'] as const
}

export function getTenancyKey() {
  return ['tenancy'] as const
}

export function getVirtualizationKey() {
  return ['virtualization'] as const
}

export function getGetCircuitsCircuitTerminationsIndexKey(
  options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/circuit-terminations/', keyArgs] as const
}

export function useGetCircuitsCircuitTerminationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTerminationsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits['circuit-terminations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsCircuitTerminationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.circuits)['circuit-terminations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTerminationsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits['circuit-terminations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCircuitsCircuitTerminationsIndexKey() {
  return ['circuits', '/circuits/circuit-terminations/', 'POST'] as const
}

export function usePostCircuitsCircuitTerminationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[0]
      options?: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCircuitsCircuitTerminationsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.circuits)['circuit-terminations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[0]
        options?: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[0]
            options?: Parameters<(typeof client.circuits)['circuit-terminations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-terminations'].post(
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

export function getGetCircuitsCircuitTerminationsIdIndexKey(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
) {
  return ['circuits', '/circuits/circuit-terminations/{id}/', params] as const
}

export function useGetCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTerminationsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.circuits['circuit-terminations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTerminationsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.circuits['circuit-terminations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCircuitsCircuitTerminationsIdIndexKey() {
  return ['circuits', '/circuits/circuit-terminations/{id}/', 'PUT'] as const
}

export function usePutCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCircuitsCircuitTerminationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.circuits)['circuit-terminations']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-terminations'](params).put(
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

export function getDeleteCircuitsCircuitTerminationsIdIndexKey() {
  return ['circuits', '/circuits/circuit-terminations/{id}/', 'DELETE'] as const
}

export function useDeleteCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCircuitsCircuitTerminationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']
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
              ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.circuits)['circuit-terminations']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-terminations'](params).delete(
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

export function getPatchCircuitsCircuitTerminationsIdIndexKey() {
  return ['circuits', '/circuits/circuit-terminations/{id}/', 'PATCH'] as const
}

export function usePatchCircuitsCircuitTerminationsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-terminations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCircuitsCircuitTerminationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']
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
              ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.circuits)['circuit-terminations']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-terminations'](params).patch(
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

export function getGetCircuitsCircuitTypesIndexKey(
  options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/circuit-types/', keyArgs] as const
}

export function useGetCircuitsCircuitTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTypesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits['circuit-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsCircuitTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.circuits)['circuit-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTypesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.circuits)['circuit-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits['circuit-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCircuitsCircuitTypesIndexKey() {
  return ['circuits', '/circuits/circuit-types/', 'POST'] as const
}

export function usePostCircuitsCircuitTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.circuits)['circuit-types']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.circuits)['circuit-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.circuits)['circuit-types']['post']>[0]
      options?: Parameters<(typeof client.circuits)['circuit-types']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCircuitsCircuitTypesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.circuits)['circuit-types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.circuits)['circuit-types']['post']>[0]
        options?: Parameters<(typeof client.circuits)['circuit-types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.circuits)['circuit-types']['post']>[0]
            options?: Parameters<(typeof client.circuits)['circuit-types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-types'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCircuitsCircuitTypesIdIndexKey(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
) {
  return ['circuits', '/circuits/circuit-types/{id}/', params] as const
}

export function useGetCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTypesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits['circuit-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitTypesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits['circuit-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCircuitsCircuitTypesIdIndexKey() {
  return ['circuits', '/circuits/circuit-types/{id}/', 'PUT'] as const
}

export function usePutCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCircuitsCircuitTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-types'](params).put(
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

export function getDeleteCircuitsCircuitTypesIdIndexKey() {
  return ['circuits', '/circuits/circuit-types/{id}/', 'DELETE'] as const
}

export function useDeleteCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCircuitsCircuitTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-types'](params).delete(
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

export function getPatchCircuitsCircuitTypesIdIndexKey() {
  return ['circuits', '/circuits/circuit-types/{id}/', 'PATCH'] as const
}

export function usePatchCircuitsCircuitTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.circuits)['circuit-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCircuitsCircuitTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.circuits)['circuit-types']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits['circuit-types'](params).patch(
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

export function getGetCircuitsCircuitsIndexKey(
  options?: Parameters<typeof client.circuits.circuits.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/circuits/', keyArgs] as const
}

export function useGetCircuitsCircuitsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.circuits.circuits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.circuits.circuits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.circuits.circuits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.circuits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsCircuitsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.circuits.circuits.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.circuits.circuits.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.circuits.circuits.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.circuits.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCircuitsCircuitsIndexKey() {
  return ['circuits', '/circuits/circuits/', 'POST'] as const
}

export function usePostCircuitsCircuitsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.circuits.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.circuits.circuits.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.circuits.circuits.post>[0]
      options?: Parameters<typeof client.circuits.circuits.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCircuitsCircuitsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.circuits.circuits.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.circuits.circuits.post>[0]
        options?: Parameters<typeof client.circuits.circuits.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.circuits.circuits.post>[0]
            options?: Parameters<typeof client.circuits.circuits.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits.circuits.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCircuitsCircuitsIdIndexKey(
  params: Parameters<typeof client.circuits.circuits>[0],
) {
  return ['circuits', '/circuits/circuits/{id}/', params] as const
}

export function useGetCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.circuits.circuits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.circuits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.circuits.circuits>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsCircuitsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.circuits(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCircuitsCircuitsIdIndexKey() {
  return ['circuits', '/circuits/circuits/{id}/', 'PUT'] as const
}

export function usePutCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCircuitsCircuitsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[0]
            options?: Parameters<ReturnType<typeof client.circuits.circuits>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits.circuits(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCircuitsCircuitsIdIndexKey() {
  return ['circuits', '/circuits/circuits/{id}/', 'DELETE'] as const
}

export function useDeleteCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCircuitsCircuitsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.circuits.circuits>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits.circuits(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCircuitsCircuitsIdIndexKey() {
  return ['circuits', '/circuits/circuits/{id}/', 'PATCH'] as const
}

export function usePatchCircuitsCircuitsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.circuits>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCircuitsCircuitsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.circuits>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.circuits.circuits>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits.circuits(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCircuitsProvidersIndexKey(
  options?: Parameters<typeof client.circuits.providers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['circuits', '/circuits/providers/', keyArgs] as const
}

export function useGetCircuitsProvidersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.circuits.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.circuits.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsProvidersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.circuits.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsProvidersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.circuits.providers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.circuits.providers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsProvidersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.circuits.providers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.providers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCircuitsProvidersIndexKey() {
  return ['circuits', '/circuits/providers/', 'POST'] as const
}

export function usePostCircuitsProvidersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.circuits.providers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.circuits.providers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.circuits.providers.post>[0]
      options?: Parameters<typeof client.circuits.providers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCircuitsProvidersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.circuits.providers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.circuits.providers.post>[0]
        options?: Parameters<typeof client.circuits.providers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.circuits.providers.post>[0]
            options?: Parameters<typeof client.circuits.providers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits.providers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCircuitsProvidersIdIndexKey(
  params: Parameters<typeof client.circuits.providers>[0],
) {
  return ['circuits', '/circuits/providers/{id}/', params] as const
}

export function useGetCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.circuits.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsProvidersIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.circuits.providers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsProvidersIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.providers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutCircuitsProvidersIdIndexKey() {
  return ['circuits', '/circuits/providers/{id}/', 'PUT'] as const
}

export function usePutCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.providers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutCircuitsProvidersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.providers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.providers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.circuits.providers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.circuits.providers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits.providers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteCircuitsProvidersIdIndexKey() {
  return ['circuits', '/circuits/providers/{id}/', 'DELETE'] as const
}

export function useDeleteCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCircuitsProvidersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.circuits.providers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits
          .providers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCircuitsProvidersIdIndexKey() {
  return ['circuits', '/circuits/providers/{id}/', 'PATCH'] as const
}

export function usePatchCircuitsProvidersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCircuitsProvidersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.circuits.providers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.circuits.providers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCircuitsProvidersIdGraphsIndexKey(
  params: Parameters<typeof client.circuits.providers>[0],
) {
  return ['circuits', '/circuits/providers/{id}/graphs/', params] as const
}

export function useGetCircuitsProvidersIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.circuits.providers>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsProvidersIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.providers(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCircuitsProvidersIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.circuits.providers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.circuits.providers>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCircuitsProvidersIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.circuits.providers>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.circuits.providers(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimCablesIndexKey(options?: Parameters<typeof client.dcim.cables.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/cables/', keyArgs] as const
}

export function useGetDcimCablesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.cables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimCablesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.cables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimCablesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.cables.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimCablesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.cables.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.cables.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimCablesIndexKey() {
  return ['dcim', '/dcim/cables/', 'POST'] as const
}

export function usePostDcimCablesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.cables.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.cables.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.cables.post>[0]
      options?: Parameters<typeof client.dcim.cables.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimCablesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.cables.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.cables.post>[0]
        options?: Parameters<typeof client.dcim.cables.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.cables.post>[0]
            options?: Parameters<typeof client.dcim.cables.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.cables.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimCablesIdIndexKey(params: Parameters<typeof client.dcim.cables>[0]) {
  return ['dcim', '/dcim/cables/{id}/', params] as const
}

export function useGetDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.cables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimCablesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.cables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.cables>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimCablesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.cables(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimCablesIdIndexKey() {
  return ['dcim', '/dcim/cables/{id}/', 'PUT'] as const
}

export function usePutDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.cables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.cables>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimCablesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.cables>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.cables>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.cables>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.cables>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.cables(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimCablesIdIndexKey() {
  return ['dcim', '/dcim/cables/{id}/', 'DELETE'] as const
}

export function useDeleteDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimCablesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.cables>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.cables(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimCablesIdIndexKey() {
  return ['dcim', '/dcim/cables/{id}/', 'PATCH'] as const
}

export function usePatchDcimCablesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.cables>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimCablesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.cables>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.cables>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.cables(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimConnectedDeviceIndexKey(
  options: Parameters<(typeof client.dcim)['connected-device']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/connected-device/', keyArgs] as const
}

export function useGetDcimConnectedDeviceIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.dcim)['connected-device']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConnectedDeviceIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['connected-device'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConnectedDeviceIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.dcim)['connected-device']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConnectedDeviceIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['connected-device']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['connected-device'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimConsoleConnectionsIndexKey(
  options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-connections/', keyArgs] as const
}

export function useGetDcimConsoleConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsoleConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimConsolePortTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-port-templates/', keyArgs] as const
}

export function useGetDcimConsolePortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsolePortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimConsolePortTemplatesIndexKey() {
  return ['dcim', '/dcim/console-port-templates/', 'POST'] as const
}

export function usePostDcimConsolePortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['console-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-port-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimConsolePortTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-port-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['console-port-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['console-port-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['console-port-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['console-port-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-port-templates'].post(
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

export function getGetDcimConsolePortTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
) {
  return ['dcim', '/dcim/console-port-templates/{id}/', params] as const
}

export function useGetDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimConsolePortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/console-port-templates/{id}/', 'PUT'] as const
}

export function usePutDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimConsolePortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-port-templates']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-port-templates'](params).put(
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

export function getDeleteDcimConsolePortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/console-port-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-port-templates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimConsolePortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-port-templates']>['delete']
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
              ReturnType<(typeof client.dcim)['console-port-templates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-port-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-port-templates'](params).delete(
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

export function getPatchDcimConsolePortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/console-port-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimConsolePortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimConsolePortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['console-port-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-port-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-port-templates'](params).patch(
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

export function getGetDcimConsolePortsIndexKey(
  options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-ports/', keyArgs] as const
}

export function useGetDcimConsolePortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsolePortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimConsolePortsIndexKey() {
  return ['dcim', '/dcim/console-ports/', 'POST'] as const
}

export function usePostDcimConsolePortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-ports']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['console-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-ports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimConsolePortsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-ports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['console-ports']['post']>[0]
        options?: Parameters<(typeof client.dcim)['console-ports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['console-ports']['post']>[0]
            options?: Parameters<(typeof client.dcim)['console-ports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-ports'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimConsolePortsIdIndexKey(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
) {
  return ['dcim', '/dcim/console-ports/{id}/', params] as const
}

export function useGetDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimConsolePortsIdIndexKey() {
  return ['dcim', '/dcim/console-ports/{id}/', 'PUT'] as const
}

export function usePutDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimConsolePortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-ports'](params).put(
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

export function getDeleteDcimConsolePortsIdIndexKey() {
  return ['dcim', '/dcim/console-ports/{id}/', 'DELETE'] as const
}

export function useDeleteDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimConsolePortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-ports'](params).delete(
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

export function getPatchDcimConsolePortsIdIndexKey() {
  return ['dcim', '/dcim/console-ports/{id}/', 'PATCH'] as const
}

export function usePatchDcimConsolePortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimConsolePortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-ports'](params).patch(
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

export function getGetDcimConsolePortsIdTraceIndexKey(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
) {
  return ['dcim', '/dcim/console-ports/{id}/trace/', params] as const
}

export function useGetDcimConsolePortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsolePortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsolePortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimConsoleServerPortTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-server-port-templates/', keyArgs] as const
}

export function useGetDcimConsoleServerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-server-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsoleServerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-server-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-server-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimConsoleServerPortTemplatesIndexKey() {
  return ['dcim', '/dcim/console-server-port-templates/', 'POST'] as const
}

export function usePostDcimConsoleServerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimConsoleServerPortTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-server-port-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['console-server-port-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-port-templates'].post(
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

export function getGetDcimConsoleServerPortTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
) {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', params] as const
}

export function useGetDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-server-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-server-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimConsoleServerPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', 'PUT'] as const
}

export function usePutDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimConsoleServerPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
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
              ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-server-port-templates']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-port-templates'](params).put(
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

export function getDeleteDcimConsoleServerPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimConsoleServerPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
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
              ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-server-port-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-port-templates'](params).delete(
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

export function getPatchDcimConsoleServerPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/console-server-port-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimConsoleServerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimConsoleServerPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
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
              ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-server-port-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-port-templates'](params).patch(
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

export function getGetDcimConsoleServerPortsIndexKey(
  options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/console-server-ports/', keyArgs] as const
}

export function useGetDcimConsoleServerPortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-server-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsoleServerPortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['console-server-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-server-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimConsoleServerPortsIndexKey() {
  return ['dcim', '/dcim/console-server-ports/', 'POST'] as const
}

export function usePostDcimConsoleServerPortsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['console-server-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['console-server-ports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimConsoleServerPortsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['console-server-ports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['console-server-ports']['post']>[0]
        options?: Parameters<(typeof client.dcim)['console-server-ports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['console-server-ports']['post']>[0]
            options?: Parameters<(typeof client.dcim)['console-server-ports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-ports'].post(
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

export function getGetDcimConsoleServerPortsIdIndexKey(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
) {
  return ['dcim', '/dcim/console-server-ports/{id}/', params] as const
}

export function useGetDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-server-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['console-server-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimConsoleServerPortsIdIndexKey() {
  return ['dcim', '/dcim/console-server-ports/{id}/', 'PUT'] as const
}

export function usePutDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimConsoleServerPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-ports'](params).put(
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

export function getDeleteDcimConsoleServerPortsIdIndexKey() {
  return ['dcim', '/dcim/console-server-ports/{id}/', 'DELETE'] as const
}

export function useDeleteDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimConsoleServerPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-server-ports']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-ports'](params).delete(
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

export function getPatchDcimConsoleServerPortsIdIndexKey() {
  return ['dcim', '/dcim/console-server-ports/{id}/', 'PATCH'] as const
}

export function usePatchDcimConsoleServerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimConsoleServerPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['console-server-ports']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['console-server-ports']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['console-server-ports'](params).patch(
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

export function getGetDcimConsoleServerPortsIdTraceIndexKey(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
) {
  return ['dcim', '/dcim/console-server-ports/{id}/trace/', params] as const
}

export function useGetDcimConsoleServerPortsIdTraceIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-server-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimConsoleServerPortsIdTraceIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['console-server-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimConsoleServerPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.dcim)['console-server-ports']>['trace']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['console-server-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimDeviceBayTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-bay-templates/', keyArgs] as const
}

export function useGetDcimDeviceBayTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBayTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bay-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceBayTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-bay-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBayTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bay-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimDeviceBayTemplatesIndexKey() {
  return ['dcim', '/dcim/device-bay-templates/', 'POST'] as const
}

export function usePostDcimDeviceBayTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimDeviceBayTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-bay-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['device-bay-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bay-templates'].post(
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

export function getGetDcimDeviceBayTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
) {
  return ['dcim', '/dcim/device-bay-templates/{id}/', params] as const
}

export function useGetDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBayTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bay-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBayTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bay-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimDeviceBayTemplatesIdIndexKey() {
  return ['dcim', '/dcim/device-bay-templates/{id}/', 'PUT'] as const
}

export function usePutDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimDeviceBayTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bay-templates'](params).put(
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

export function getDeleteDcimDeviceBayTemplatesIdIndexKey() {
  return ['dcim', '/dcim/device-bay-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimDeviceBayTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['device-bay-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bay-templates'](params).delete(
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

export function getPatchDcimDeviceBayTemplatesIdIndexKey() {
  return ['dcim', '/dcim/device-bay-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimDeviceBayTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bay-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimDeviceBayTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['device-bay-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bay-templates'](params).patch(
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

export function getGetDcimDeviceBaysIndexKey(
  options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-bays/', keyArgs] as const
}

export function useGetDcimDeviceBaysIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBaysIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bays'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceBaysIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-bays']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBaysIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-bays']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bays'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimDeviceBaysIndexKey() {
  return ['dcim', '/dcim/device-bays/', 'POST'] as const
}

export function usePostDcimDeviceBaysIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-bays']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-bays']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['device-bays']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-bays']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimDeviceBaysIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-bays']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['device-bays']['post']>[0]
        options?: Parameters<(typeof client.dcim)['device-bays']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['device-bays']['post']>[0]
            options?: Parameters<(typeof client.dcim)['device-bays']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bays'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimDeviceBaysIdIndexKey(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
) {
  return ['dcim', '/dcim/device-bays/{id}/', params] as const
}

export function useGetDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBaysIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bays'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceBaysIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-bays'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimDeviceBaysIdIndexKey() {
  return ['dcim', '/dcim/device-bays/{id}/', 'PUT'] as const
}

export function usePutDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimDeviceBaysIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bays'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimDeviceBaysIdIndexKey() {
  return ['dcim', '/dcim/device-bays/{id}/', 'DELETE'] as const
}

export function useDeleteDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimDeviceBaysIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bays'](params).delete(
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

export function getPatchDcimDeviceBaysIdIndexKey() {
  return ['dcim', '/dcim/device-bays/{id}/', 'PATCH'] as const
}

export function usePatchDcimDeviceBaysIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-bays']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimDeviceBaysIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-bays']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-bays']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-bays'](params).patch(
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

export function getGetDcimDeviceRolesIndexKey(
  options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-roles/', keyArgs] as const
}

export function useGetDcimDeviceRolesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceRolesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimDeviceRolesIndexKey() {
  return ['dcim', '/dcim/device-roles/', 'POST'] as const
}

export function usePostDcimDeviceRolesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-roles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['device-roles']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-roles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimDeviceRolesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['device-roles']['post']>[0]
        options?: Parameters<(typeof client.dcim)['device-roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['device-roles']['post']>[0]
            options?: Parameters<(typeof client.dcim)['device-roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-roles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimDeviceRolesIdIndexKey(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
) {
  return ['dcim', '/dcim/device-roles/{id}/', params] as const
}

export function useGetDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimDeviceRolesIdIndexKey() {
  return ['dcim', '/dcim/device-roles/{id}/', 'PUT'] as const
}

export function usePutDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimDeviceRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-roles'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimDeviceRolesIdIndexKey() {
  return ['dcim', '/dcim/device-roles/{id}/', 'DELETE'] as const
}

export function useDeleteDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimDeviceRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-roles'](params).delete(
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

export function getPatchDcimDeviceRolesIdIndexKey() {
  return ['dcim', '/dcim/device-roles/{id}/', 'PATCH'] as const
}

export function usePatchDcimDeviceRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimDeviceRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-roles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-roles']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-roles'](params).patch(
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

export function getGetDcimDeviceTypesIndexKey(
  options?: Parameters<(typeof client.dcim)['device-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/device-types/', keyArgs] as const
}

export function useGetDcimDeviceTypesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceTypesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceTypesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['device-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceTypesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimDeviceTypesIndexKey() {
  return ['dcim', '/dcim/device-types/', 'POST'] as const
}

export function usePostDcimDeviceTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['device-types']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['device-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['device-types']['post']>[0]
      options?: Parameters<(typeof client.dcim)['device-types']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimDeviceTypesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['device-types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['device-types']['post']>[0]
        options?: Parameters<(typeof client.dcim)['device-types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['device-types']['post']>[0]
            options?: Parameters<(typeof client.dcim)['device-types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-types'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimDeviceTypesIdIndexKey(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
) {
  return ['dcim', '/dcim/device-types/{id}/', params] as const
}

export function useGetDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceTypesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDeviceTypesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['device-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimDeviceTypesIdIndexKey() {
  return ['dcim', '/dcim/device-types/{id}/', 'PUT'] as const
}

export function usePutDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimDeviceTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-types'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimDeviceTypesIdIndexKey() {
  return ['dcim', '/dcim/device-types/{id}/', 'DELETE'] as const
}

export function useDeleteDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimDeviceTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-types'](params).delete(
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

export function getPatchDcimDeviceTypesIdIndexKey() {
  return ['dcim', '/dcim/device-types/{id}/', 'PATCH'] as const
}

export function usePatchDcimDeviceTypesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['device-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimDeviceTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['device-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['device-types']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['device-types'](params).patch(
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

export function getGetDcimDevicesIndexKey(options?: Parameters<typeof client.dcim.devices.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/devices/', keyArgs] as const
}

export function useGetDcimDevicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDevicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.devices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.devices.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimDevicesIndexKey() {
  return ['dcim', '/dcim/devices/', 'POST'] as const
}

export function usePostDcimDevicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.devices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.devices.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.devices.post>[0]
      options?: Parameters<typeof client.dcim.devices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimDevicesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.devices.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.devices.post>[0]
        options?: Parameters<typeof client.dcim.devices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.devices.post>[0]
            options?: Parameters<typeof client.dcim.devices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.devices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimDevicesIdIndexKey(params: Parameters<typeof client.dcim.devices>[0]) {
  return ['dcim', '/dcim/devices/{id}/', params] as const
}

export function useGetDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.devices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimDevicesIdIndexKey() {
  return ['dcim', '/dcim/devices/{id}/', 'PUT'] as const
}

export function usePutDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.devices>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimDevicesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.devices>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.devices>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.devices>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.devices>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.devices(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimDevicesIdIndexKey() {
  return ['dcim', '/dcim/devices/{id}/', 'DELETE'] as const
}

export function useDeleteDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimDevicesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.devices>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.devices(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimDevicesIdIndexKey() {
  return ['dcim', '/dcim/devices/{id}/', 'PATCH'] as const
}

export function usePatchDcimDevicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimDevicesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.devices>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.devices(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimDevicesIdGraphsIndexKey(
  params: Parameters<typeof client.dcim.devices>[0],
) {
  return ['dcim', '/dcim/devices/{id}/graphs/', params] as const
}

export function useGetDcimDevicesIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.devices>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDevicesIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.devices>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimDevicesIdNapalmIndexKey(
  params: Parameters<typeof client.dcim.devices>[0],
  options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/devices/{id}/napalm/', params, keyArgs] as const
}

export function useGetDcimDevicesIdNapalmIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIdNapalmIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices(params).napalm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimDevicesIdNapalmIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.devices>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.dcim.devices>['napalm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimDevicesIdNapalmIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.devices>['napalm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.devices(params).napalm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimFrontPortTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/front-port-templates/', keyArgs] as const
}

export function useGetDcimFrontPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimFrontPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['front-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimFrontPortTemplatesIndexKey() {
  return ['dcim', '/dcim/front-port-templates/', 'POST'] as const
}

export function usePostDcimFrontPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['front-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['front-port-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimFrontPortTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['front-port-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['front-port-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['front-port-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['front-port-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['front-port-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-port-templates'].post(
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

export function getGetDcimFrontPortTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
) {
  return ['dcim', '/dcim/front-port-templates/{id}/', params] as const
}

export function useGetDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimFrontPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/front-port-templates/{id}/', 'PUT'] as const
}

export function usePutDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimFrontPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-port-templates'](params).put(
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

export function getDeleteDcimFrontPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/front-port-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimFrontPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['front-port-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-port-templates'](params).delete(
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

export function getPatchDcimFrontPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/front-port-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimFrontPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimFrontPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['front-port-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['front-port-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-port-templates'](params).patch(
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

export function getGetDcimFrontPortsIndexKey(
  options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/front-ports/', keyArgs] as const
}

export function useGetDcimFrontPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimFrontPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['front-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['front-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimFrontPortsIndexKey() {
  return ['dcim', '/dcim/front-ports/', 'POST'] as const
}

export function usePostDcimFrontPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['front-ports']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['front-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['front-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['front-ports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimFrontPortsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['front-ports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['front-ports']['post']>[0]
        options?: Parameters<(typeof client.dcim)['front-ports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['front-ports']['post']>[0]
            options?: Parameters<(typeof client.dcim)['front-ports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-ports'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimFrontPortsIdIndexKey(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
) {
  return ['dcim', '/dcim/front-ports/{id}/', params] as const
}

export function useGetDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimFrontPortsIdIndexKey() {
  return ['dcim', '/dcim/front-ports/{id}/', 'PUT'] as const
}

export function usePutDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimFrontPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-ports'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimFrontPortsIdIndexKey() {
  return ['dcim', '/dcim/front-ports/{id}/', 'DELETE'] as const
}

export function useDeleteDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimFrontPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-ports'](params).delete(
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

export function getPatchDcimFrontPortsIdIndexKey() {
  return ['dcim', '/dcim/front-ports/{id}/', 'PATCH'] as const
}

export function usePatchDcimFrontPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimFrontPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['front-ports'](params).patch(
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

export function getGetDcimFrontPortsIdTraceIndexKey(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
) {
  return ['dcim', '/dcim/front-ports/{id}/trace/', params] as const
}

export function useGetDcimFrontPortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimFrontPortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['front-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimFrontPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['front-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['front-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimInterfaceConnectionsIndexKey(
  options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/interface-connections/', keyArgs] as const
}

export function useGetDcimInterfaceConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfaceConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['interface-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInterfaceConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['interface-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfaceConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['interface-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['interface-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimInterfaceTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/interface-templates/', keyArgs] as const
}

export function useGetDcimInterfaceTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfaceTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['interface-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInterfaceTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['interface-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfaceTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['interface-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['interface-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimInterfaceTemplatesIndexKey() {
  return ['dcim', '/dcim/interface-templates/', 'POST'] as const
}

export function usePostDcimInterfaceTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['interface-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['interface-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['interface-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['interface-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimInterfaceTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['interface-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['interface-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['interface-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['interface-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['interface-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['interface-templates'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimInterfaceTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
) {
  return ['dcim', '/dcim/interface-templates/{id}/', params] as const
}

export function useGetDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfaceTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['interface-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfaceTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['interface-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimInterfaceTemplatesIdIndexKey() {
  return ['dcim', '/dcim/interface-templates/{id}/', 'PUT'] as const
}

export function usePutDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimInterfaceTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['interface-templates'](params).put(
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

export function getDeleteDcimInterfaceTemplatesIdIndexKey() {
  return ['dcim', '/dcim/interface-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimInterfaceTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['interface-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['interface-templates'](params).delete(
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

export function getPatchDcimInterfaceTemplatesIdIndexKey() {
  return ['dcim', '/dcim/interface-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimInterfaceTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['interface-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimInterfaceTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['interface-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['interface-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['interface-templates'](params).patch(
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

export function getGetDcimInterfacesIndexKey(
  options?: Parameters<typeof client.dcim.interfaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/interfaces/', keyArgs] as const
}

export function useGetDcimInterfacesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.interfaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInterfacesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.interfaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.interfaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimInterfacesIndexKey() {
  return ['dcim', '/dcim/interfaces/', 'POST'] as const
}

export function usePostDcimInterfacesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.interfaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.interfaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.interfaces.post>[0]
      options?: Parameters<typeof client.dcim.interfaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimInterfacesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.interfaces.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.interfaces.post>[0]
        options?: Parameters<typeof client.dcim.interfaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.interfaces.post>[0]
            options?: Parameters<typeof client.dcim.interfaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.interfaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimInterfacesIdIndexKey(
  params: Parameters<typeof client.dcim.interfaces>[0],
) {
  return ['dcim', '/dcim/interfaces/{id}/', params] as const
}

export function useGetDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimInterfacesIdIndexKey() {
  return ['dcim', '/dcim/interfaces/{id}/', 'PUT'] as const
}

export function usePutDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimInterfacesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.interfaces>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.interfaces(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimInterfacesIdIndexKey() {
  return ['dcim', '/dcim/interfaces/{id}/', 'DELETE'] as const
}

export function useDeleteDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimInterfacesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.interfaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.interfaces(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimInterfacesIdIndexKey() {
  return ['dcim', '/dcim/interfaces/{id}/', 'PATCH'] as const
}

export function usePatchDcimInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimInterfacesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.interfaces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.interfaces(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimInterfacesIdGraphsIndexKey(
  params: Parameters<typeof client.dcim.interfaces>[0],
) {
  return ['dcim', '/dcim/interfaces/{id}/graphs/', params] as const
}

export function useGetDcimInterfacesIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInterfacesIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimInterfacesIdTraceIndexKey(
  params: Parameters<typeof client.dcim.interfaces>[0],
) {
  return ['dcim', '/dcim/interfaces/{id}/trace/', params] as const
}

export function useGetDcimInterfacesIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces(params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInterfacesIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.interfaces>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInterfacesIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.interfaces>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.interfaces(params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimInventoryItemsIndexKey(
  options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/inventory-items/', keyArgs] as const
}

export function useGetDcimInventoryItemsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInventoryItemsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['inventory-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInventoryItemsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['inventory-items']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInventoryItemsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['inventory-items']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['inventory-items'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimInventoryItemsIndexKey() {
  return ['dcim', '/dcim/inventory-items/', 'POST'] as const
}

export function usePostDcimInventoryItemsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['inventory-items']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['inventory-items']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['inventory-items']['post']>[0]
      options?: Parameters<(typeof client.dcim)['inventory-items']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimInventoryItemsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['inventory-items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['inventory-items']['post']>[0]
        options?: Parameters<(typeof client.dcim)['inventory-items']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['inventory-items']['post']>[0]
            options?: Parameters<(typeof client.dcim)['inventory-items']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['inventory-items'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimInventoryItemsIdIndexKey(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
) {
  return ['dcim', '/dcim/inventory-items/{id}/', params] as const
}

export function useGetDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInventoryItemsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['inventory-items'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimInventoryItemsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['inventory-items'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimInventoryItemsIdIndexKey() {
  return ['dcim', '/dcim/inventory-items/{id}/', 'PUT'] as const
}

export function usePutDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimInventoryItemsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['inventory-items'](params).put(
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

export function getDeleteDcimInventoryItemsIdIndexKey() {
  return ['dcim', '/dcim/inventory-items/{id}/', 'DELETE'] as const
}

export function useDeleteDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimInventoryItemsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['inventory-items'](params).delete(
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

export function getPatchDcimInventoryItemsIdIndexKey() {
  return ['dcim', '/dcim/inventory-items/{id}/', 'PATCH'] as const
}

export function usePatchDcimInventoryItemsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['inventory-items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimInventoryItemsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['inventory-items']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['inventory-items'](params).patch(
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

export function getGetDcimManufacturersIndexKey(
  options?: Parameters<typeof client.dcim.manufacturers.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/manufacturers/', keyArgs] as const
}

export function useGetDcimManufacturersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.manufacturers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimManufacturersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.manufacturers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimManufacturersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.manufacturers.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimManufacturersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.manufacturers.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimManufacturersIndexKey() {
  return ['dcim', '/dcim/manufacturers/', 'POST'] as const
}

export function usePostDcimManufacturersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.manufacturers.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.manufacturers.post>[0]
      options?: Parameters<typeof client.dcim.manufacturers.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimManufacturersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.manufacturers.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.manufacturers.post>[0]
        options?: Parameters<typeof client.dcim.manufacturers.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.manufacturers.post>[0]
            options?: Parameters<typeof client.dcim.manufacturers.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.manufacturers.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimManufacturersIdIndexKey(
  params: Parameters<typeof client.dcim.manufacturers>[0],
) {
  return ['dcim', '/dcim/manufacturers/{id}/', params] as const
}

export function useGetDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimManufacturersIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.manufacturers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimManufacturersIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.manufacturers(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimManufacturersIdIndexKey() {
  return ['dcim', '/dcim/manufacturers/{id}/', 'PUT'] as const
}

export function usePutDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimManufacturersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.manufacturers(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimManufacturersIdIndexKey() {
  return ['dcim', '/dcim/manufacturers/{id}/', 'DELETE'] as const
}

export function useDeleteDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimManufacturersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim
          .manufacturers(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimManufacturersIdIndexKey() {
  return ['dcim', '/dcim/manufacturers/{id}/', 'PATCH'] as const
}

export function usePatchDcimManufacturersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.manufacturers>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimManufacturersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.manufacturers>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.manufacturers>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.manufacturers(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimPlatformsIndexKey(
  options?: Parameters<typeof client.dcim.platforms.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/platforms/', keyArgs] as const
}

export function useGetDcimPlatformsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.platforms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPlatformsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.platforms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPlatformsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.platforms.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPlatformsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.platforms.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.platforms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimPlatformsIndexKey() {
  return ['dcim', '/dcim/platforms/', 'POST'] as const
}

export function usePostDcimPlatformsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.platforms.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.platforms.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.platforms.post>[0]
      options?: Parameters<typeof client.dcim.platforms.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimPlatformsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.platforms.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.platforms.post>[0]
        options?: Parameters<typeof client.dcim.platforms.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.platforms.post>[0]
            options?: Parameters<typeof client.dcim.platforms.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.platforms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimPlatformsIdIndexKey(params: Parameters<typeof client.dcim.platforms>[0]) {
  return ['dcim', '/dcim/platforms/{id}/', params] as const
}

export function useGetDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.platforms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPlatformsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.platforms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.platforms>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPlatformsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.platforms(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimPlatformsIdIndexKey() {
  return ['dcim', '/dcim/platforms/{id}/', 'PUT'] as const
}

export function usePutDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimPlatformsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.platforms>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.platforms(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimPlatformsIdIndexKey() {
  return ['dcim', '/dcim/platforms/{id}/', 'DELETE'] as const
}

export function useDeleteDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimPlatformsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.platforms>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.platforms(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimPlatformsIdIndexKey() {
  return ['dcim', '/dcim/platforms/{id}/', 'PATCH'] as const
}

export function usePatchDcimPlatformsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.platforms>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimPlatformsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.platforms>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.platforms>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.platforms(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimPowerConnectionsIndexKey(
  options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-connections/', keyArgs] as const
}

export function useGetDcimPowerConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerConnectionsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-connections']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerConnectionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-connections']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-connections'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimPowerFeedsIndexKey(
  options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-feeds/', keyArgs] as const
}

export function useGetDcimPowerFeedsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerFeedsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-feeds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerFeedsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-feeds']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerFeedsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-feeds']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-feeds'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimPowerFeedsIndexKey() {
  return ['dcim', '/dcim/power-feeds/', 'POST'] as const
}

export function usePostDcimPowerFeedsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-feeds']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-feeds']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['power-feeds']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-feeds']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimPowerFeedsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-feeds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['power-feeds']['post']>[0]
        options?: Parameters<(typeof client.dcim)['power-feeds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['power-feeds']['post']>[0]
            options?: Parameters<(typeof client.dcim)['power-feeds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-feeds'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimPowerFeedsIdIndexKey(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
) {
  return ['dcim', '/dcim/power-feeds/{id}/', params] as const
}

export function useGetDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerFeedsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-feeds'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerFeedsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-feeds'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimPowerFeedsIdIndexKey() {
  return ['dcim', '/dcim/power-feeds/{id}/', 'PUT'] as const
}

export function usePutDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimPowerFeedsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-feeds'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimPowerFeedsIdIndexKey() {
  return ['dcim', '/dcim/power-feeds/{id}/', 'DELETE'] as const
}

export function useDeleteDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimPowerFeedsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-feeds'](params).delete(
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

export function getPatchDcimPowerFeedsIdIndexKey() {
  return ['dcim', '/dcim/power-feeds/{id}/', 'PATCH'] as const
}

export function usePatchDcimPowerFeedsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-feeds']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimPowerFeedsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-feeds']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-feeds'](params).patch(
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

export function getGetDcimPowerOutletTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-outlet-templates/', keyArgs] as const
}

export function useGetDcimPowerOutletTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlet-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerOutletTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-outlet-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlet-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimPowerOutletTemplatesIndexKey() {
  return ['dcim', '/dcim/power-outlet-templates/', 'POST'] as const
}

export function usePostDcimPowerOutletTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimPowerOutletTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-outlet-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['power-outlet-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlet-templates'].post(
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

export function getGetDcimPowerOutletTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
) {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', params] as const
}

export function useGetDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['power-outlet-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.dcim['power-outlet-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimPowerOutletTemplatesIdIndexKey() {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', 'PUT'] as const
}

export function usePutDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimPowerOutletTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-outlet-templates']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlet-templates'](params).put(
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

export function getDeleteDcimPowerOutletTemplatesIdIndexKey() {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimPowerOutletTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']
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
              ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-outlet-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlet-templates'](params).delete(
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

export function getPatchDcimPowerOutletTemplatesIdIndexKey() {
  return ['dcim', '/dcim/power-outlet-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimPowerOutletTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlet-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimPowerOutletTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-outlet-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlet-templates'](params).patch(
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

export function getGetDcimPowerOutletsIndexKey(
  options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-outlets/', keyArgs] as const
}

export function useGetDcimPowerOutletsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerOutletsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-outlets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-outlets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimPowerOutletsIndexKey() {
  return ['dcim', '/dcim/power-outlets/', 'POST'] as const
}

export function usePostDcimPowerOutletsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-outlets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-outlets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['power-outlets']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-outlets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimPowerOutletsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-outlets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['power-outlets']['post']>[0]
        options?: Parameters<(typeof client.dcim)['power-outlets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['power-outlets']['post']>[0]
            options?: Parameters<(typeof client.dcim)['power-outlets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlets'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimPowerOutletsIdIndexKey(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
) {
  return ['dcim', '/dcim/power-outlets/{id}/', params] as const
}

export function useGetDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimPowerOutletsIdIndexKey() {
  return ['dcim', '/dcim/power-outlets/{id}/', 'PUT'] as const
}

export function usePutDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimPowerOutletsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlets'](params).put(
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

export function getDeleteDcimPowerOutletsIdIndexKey() {
  return ['dcim', '/dcim/power-outlets/{id}/', 'DELETE'] as const
}

export function useDeleteDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimPowerOutletsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlets'](params).delete(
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

export function getPatchDcimPowerOutletsIdIndexKey() {
  return ['dcim', '/dcim/power-outlets/{id}/', 'PATCH'] as const
}

export function usePatchDcimPowerOutletsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimPowerOutletsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-outlets'](params).patch(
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

export function getGetDcimPowerOutletsIdTraceIndexKey(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
) {
  return ['dcim', '/dcim/power-outlets/{id}/trace/', params] as const
}

export function useGetDcimPowerOutletsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlets'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerOutletsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-outlets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerOutletsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-outlets']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-outlets'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimPowerPanelsIndexKey(
  options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-panels/', keyArgs] as const
}

export function useGetDcimPowerPanelsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPanelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-panels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerPanelsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-panels']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPanelsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-panels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-panels'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimPowerPanelsIndexKey() {
  return ['dcim', '/dcim/power-panels/', 'POST'] as const
}

export function usePostDcimPowerPanelsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-panels']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-panels']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['power-panels']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-panels']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimPowerPanelsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-panels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['power-panels']['post']>[0]
        options?: Parameters<(typeof client.dcim)['power-panels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['power-panels']['post']>[0]
            options?: Parameters<(typeof client.dcim)['power-panels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-panels'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimPowerPanelsIdIndexKey(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
) {
  return ['dcim', '/dcim/power-panels/{id}/', params] as const
}

export function useGetDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPanelsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-panels'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPanelsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-panels'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimPowerPanelsIdIndexKey() {
  return ['dcim', '/dcim/power-panels/{id}/', 'PUT'] as const
}

export function usePutDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimPowerPanelsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-panels'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimPowerPanelsIdIndexKey() {
  return ['dcim', '/dcim/power-panels/{id}/', 'DELETE'] as const
}

export function useDeleteDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimPowerPanelsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-panels'](params).delete(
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

export function getPatchDcimPowerPanelsIdIndexKey() {
  return ['dcim', '/dcim/power-panels/{id}/', 'PATCH'] as const
}

export function usePatchDcimPowerPanelsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-panels']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimPowerPanelsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-panels']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-panels']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-panels'](params).patch(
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

export function getGetDcimPowerPortTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-port-templates/', keyArgs] as const
}

export function useGetDcimPowerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimPowerPortTemplatesIndexKey() {
  return ['dcim', '/dcim/power-port-templates/', 'POST'] as const
}

export function usePostDcimPowerPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['power-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-port-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimPowerPortTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-port-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['power-port-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['power-port-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['power-port-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['power-port-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-port-templates'].post(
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

export function getGetDcimPowerPortTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
) {
  return ['dcim', '/dcim/power-port-templates/{id}/', params] as const
}

export function useGetDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimPowerPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/power-port-templates/{id}/', 'PUT'] as const
}

export function usePutDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimPowerPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-port-templates'](params).put(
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

export function getDeleteDcimPowerPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/power-port-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimPowerPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-port-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-port-templates'](params).delete(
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

export function getPatchDcimPowerPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/power-port-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimPowerPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimPowerPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-port-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['power-port-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-port-templates'](params).patch(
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

export function getGetDcimPowerPortsIndexKey(
  options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/power-ports/', keyArgs] as const
}

export function useGetDcimPowerPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['power-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimPowerPortsIndexKey() {
  return ['dcim', '/dcim/power-ports/', 'POST'] as const
}

export function usePostDcimPowerPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['power-ports']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['power-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['power-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['power-ports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimPowerPortsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['power-ports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['power-ports']['post']>[0]
        options?: Parameters<(typeof client.dcim)['power-ports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['power-ports']['post']>[0]
            options?: Parameters<(typeof client.dcim)['power-ports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-ports'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimPowerPortsIdIndexKey(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
) {
  return ['dcim', '/dcim/power-ports/{id}/', params] as const
}

export function useGetDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimPowerPortsIdIndexKey() {
  return ['dcim', '/dcim/power-ports/{id}/', 'PUT'] as const
}

export function usePutDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimPowerPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-ports'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimPowerPortsIdIndexKey() {
  return ['dcim', '/dcim/power-ports/{id}/', 'DELETE'] as const
}

export function useDeleteDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimPowerPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-ports'](params).delete(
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

export function getPatchDcimPowerPortsIdIndexKey() {
  return ['dcim', '/dcim/power-ports/{id}/', 'PATCH'] as const
}

export function usePatchDcimPowerPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimPowerPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['power-ports'](params).patch(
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

export function getGetDcimPowerPortsIdTraceIndexKey(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
) {
  return ['dcim', '/dcim/power-ports/{id}/trace/', params] as const
}

export function useGetDcimPowerPortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimPowerPortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['power-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimPowerPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['power-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['power-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimRackGroupsIndexKey(
  options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rack-groups/', keyArgs] as const
}

export function useGetDcimRackGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRackGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rack-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimRackGroupsIndexKey() {
  return ['dcim', '/dcim/rack-groups/', 'POST'] as const
}

export function usePostDcimRackGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-groups']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['rack-groups']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rack-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimRackGroupsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['rack-groups']['post']>[0]
        options?: Parameters<(typeof client.dcim)['rack-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['rack-groups']['post']>[0]
            options?: Parameters<(typeof client.dcim)['rack-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRackGroupsIdIndexKey(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
) {
  return ['dcim', '/dcim/rack-groups/{id}/', params] as const
}

export function useGetDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimRackGroupsIdIndexKey() {
  return ['dcim', '/dcim/rack-groups/{id}/', 'PUT'] as const
}

export function usePutDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimRackGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-groups'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimRackGroupsIdIndexKey() {
  return ['dcim', '/dcim/rack-groups/{id}/', 'DELETE'] as const
}

export function useDeleteDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimRackGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-groups'](params).delete(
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

export function getPatchDcimRackGroupsIdIndexKey() {
  return ['dcim', '/dcim/rack-groups/{id}/', 'PATCH'] as const
}

export function usePatchDcimRackGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimRackGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-groups'](params).patch(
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

export function getGetDcimRackReservationsIndexKey(
  options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rack-reservations/', keyArgs] as const
}

export function useGetDcimRackReservationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackReservationsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-reservations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRackReservationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rack-reservations']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackReservationsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-reservations'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimRackReservationsIndexKey() {
  return ['dcim', '/dcim/rack-reservations/', 'POST'] as const
}

export function usePostDcimRackReservationsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['rack-reservations']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rack-reservations']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimRackReservationsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-reservations']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['rack-reservations']['post']>[0]
        options?: Parameters<(typeof client.dcim)['rack-reservations']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['rack-reservations']['post']>[0]
            options?: Parameters<(typeof client.dcim)['rack-reservations']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-reservations'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRackReservationsIdIndexKey(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
) {
  return ['dcim', '/dcim/rack-reservations/{id}/', params] as const
}

export function useGetDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackReservationsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-reservations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackReservationsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-reservations'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimRackReservationsIdIndexKey() {
  return ['dcim', '/dcim/rack-reservations/{id}/', 'PUT'] as const
}

export function usePutDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimRackReservationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-reservations'](params).put(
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

export function getDeleteDcimRackReservationsIdIndexKey() {
  return ['dcim', '/dcim/rack-reservations/{id}/', 'DELETE'] as const
}

export function useDeleteDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimRackReservationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-reservations'](params).delete(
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

export function getPatchDcimRackReservationsIdIndexKey() {
  return ['dcim', '/dcim/rack-reservations/{id}/', 'PATCH'] as const
}

export function usePatchDcimRackReservationsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-reservations']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimRackReservationsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-reservations']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-reservations'](params).patch(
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

export function getGetDcimRackRolesIndexKey(
  options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rack-roles/', keyArgs] as const
}

export function useGetDcimRackRolesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRackRolesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rack-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimRackRolesIndexKey() {
  return ['dcim', '/dcim/rack-roles/', 'POST'] as const
}

export function usePostDcimRackRolesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rack-roles']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rack-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['rack-roles']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rack-roles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimRackRolesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rack-roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['rack-roles']['post']>[0]
        options?: Parameters<(typeof client.dcim)['rack-roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['rack-roles']['post']>[0]
            options?: Parameters<(typeof client.dcim)['rack-roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-roles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRackRolesIdIndexKey(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
) {
  return ['dcim', '/dcim/rack-roles/{id}/', params] as const
}

export function useGetDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRackRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rack-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimRackRolesIdIndexKey() {
  return ['dcim', '/dcim/rack-roles/{id}/', 'PUT'] as const
}

export function usePutDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimRackRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-roles'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimRackRolesIdIndexKey() {
  return ['dcim', '/dcim/rack-roles/{id}/', 'DELETE'] as const
}

export function useDeleteDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimRackRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-roles'](params).delete(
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

export function getPatchDcimRackRolesIdIndexKey() {
  return ['dcim', '/dcim/rack-roles/{id}/', 'PATCH'] as const
}

export function usePatchDcimRackRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rack-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimRackRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rack-roles']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rack-roles'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRacksIndexKey(options?: Parameters<typeof client.dcim.racks.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/racks/', keyArgs] as const
}

export function useGetDcimRacksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.racks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRacksIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.racks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRacksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.racks.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRacksIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.racks.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.racks.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimRacksIndexKey() {
  return ['dcim', '/dcim/racks/', 'POST'] as const
}

export function usePostDcimRacksIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.racks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.racks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.racks.post>[0]
      options?: Parameters<typeof client.dcim.racks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimRacksIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.racks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.racks.post>[0]
        options?: Parameters<typeof client.dcim.racks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.racks.post>[0]
            options?: Parameters<typeof client.dcim.racks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.racks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRacksIdIndexKey(params: Parameters<typeof client.dcim.racks>[0]) {
  return ['dcim', '/dcim/racks/{id}/', params] as const
}

export function useGetDcimRacksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.racks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRacksIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.racks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRacksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.racks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRacksIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.racks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimRacksIdIndexKey() {
  return ['dcim', '/dcim/racks/{id}/', 'PUT'] as const
}

export function usePutDcimRacksIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.racks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.racks>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimRacksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.racks>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.racks>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.racks>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.racks>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.racks(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimRacksIdIndexKey() {
  return ['dcim', '/dcim/racks/{id}/', 'DELETE'] as const
}

export function useDeleteDcimRacksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimRacksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.racks>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.racks(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimRacksIdIndexKey() {
  return ['dcim', '/dcim/racks/{id}/', 'PATCH'] as const
}

export function usePatchDcimRacksIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimRacksIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.racks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.racks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRacksIdElevationIndexKey(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/racks/{id}/elevation/', params, keyArgs] as const
}

export function useGetDcimRacksIdElevationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRacksIdElevationIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.racks(params).elevation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRacksIdElevationIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.racks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.racks>['elevation']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRacksIdElevationIndexKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.racks>['elevation']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.racks(params).elevation.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimRearPortTemplatesIndexKey(
  options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rear-port-templates/', keyArgs] as const
}

export function useGetDcimRearPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRearPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rear-port-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-port-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimRearPortTemplatesIndexKey() {
  return ['dcim', '/dcim/rear-port-templates/', 'POST'] as const
}

export function usePostDcimRearPortTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimRearPortTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rear-port-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[0]
        options?: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[0]
            options?: Parameters<(typeof client.dcim)['rear-port-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-port-templates'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRearPortTemplatesIdIndexKey(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
) {
  return ['dcim', '/dcim/rear-port-templates/{id}/', params] as const
}

export function useGetDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-port-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimRearPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/rear-port-templates/{id}/', 'PUT'] as const
}

export function usePutDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimRearPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-port-templates'](params).put(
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

export function getDeleteDcimRearPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/rear-port-templates/{id}/', 'DELETE'] as const
}

export function useDeleteDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimRearPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['rear-port-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-port-templates'](params).delete(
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

export function getPatchDcimRearPortTemplatesIdIndexKey() {
  return ['dcim', '/dcim/rear-port-templates/{id}/', 'PATCH'] as const
}

export function usePatchDcimRearPortTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-port-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimRearPortTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.dcim)['rear-port-templates']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-port-templates'](params).patch(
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

export function getGetDcimRearPortsIndexKey(
  options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/rear-ports/', keyArgs] as const
}

export function useGetDcimRearPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRearPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['rear-ports']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rear-ports']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-ports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimRearPortsIndexKey() {
  return ['dcim', '/dcim/rear-ports/', 'POST'] as const
}

export function usePostDcimRearPortsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.dcim)['rear-ports']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['rear-ports']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['rear-ports']['post']>[0]
      options?: Parameters<(typeof client.dcim)['rear-ports']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimRearPortsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['rear-ports']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['rear-ports']['post']>[0]
        options?: Parameters<(typeof client.dcim)['rear-ports']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['rear-ports']['post']>[0]
            options?: Parameters<(typeof client.dcim)['rear-ports']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-ports'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRearPortsIdIndexKey(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
) {
  return ['dcim', '/dcim/rear-ports/{id}/', params] as const
}

export function useGetDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-ports'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimRearPortsIdIndexKey() {
  return ['dcim', '/dcim/rear-ports/{id}/', 'PUT'] as const
}

export function usePutDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimRearPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-ports'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimRearPortsIdIndexKey() {
  return ['dcim', '/dcim/rear-ports/{id}/', 'DELETE'] as const
}

export function useDeleteDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimRearPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-ports'](params).delete(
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

export function getPatchDcimRearPortsIdIndexKey() {
  return ['dcim', '/dcim/rear-ports/{id}/', 'PATCH'] as const
}

export function usePatchDcimRearPortsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimRearPortsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['rear-ports'](params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRearPortsIdTraceIndexKey(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
) {
  return ['dcim', '/dcim/rear-ports/{id}/trace/', params] as const
}

export function useGetDcimRearPortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRearPortsIdTraceIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['rear-ports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRearPortsIdTraceIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['rear-ports']>['trace']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['rear-ports'](params).trace.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimRegionsIndexKey(options?: Parameters<typeof client.dcim.regions.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/regions/', keyArgs] as const
}

export function useGetDcimRegionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRegionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRegionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRegionsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimRegionsIndexKey() {
  return ['dcim', '/dcim/regions/', 'POST'] as const
}

export function usePostDcimRegionsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.regions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.regions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.regions.post>[0]
      options?: Parameters<typeof client.dcim.regions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimRegionsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.regions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.regions.post>[0]
        options?: Parameters<typeof client.dcim.regions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.regions.post>[0]
            options?: Parameters<typeof client.dcim.regions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.regions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimRegionsIdIndexKey(params: Parameters<typeof client.dcim.regions>[0]) {
  return ['dcim', '/dcim/regions/{id}/', params] as const
}

export function useGetDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRegionsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimRegionsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimRegionsIdIndexKey() {
  return ['dcim', '/dcim/regions/{id}/', 'PUT'] as const
}

export function usePutDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.regions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.regions>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimRegionsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.regions>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.regions>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.regions>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.regions>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.regions(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimRegionsIdIndexKey() {
  return ['dcim', '/dcim/regions/{id}/', 'DELETE'] as const
}

export function useDeleteDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimRegionsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.regions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.regions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimRegionsIdIndexKey() {
  return ['dcim', '/dcim/regions/{id}/', 'PATCH'] as const
}

export function usePatchDcimRegionsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimRegionsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.regions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.regions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.regions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimSitesIndexKey(options?: Parameters<typeof client.dcim.sites.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/sites/', keyArgs] as const
}

export function useGetDcimSitesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimSitesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimSitesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.dcim.sites.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimSitesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.dcim.sites.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.sites.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimSitesIndexKey() {
  return ['dcim', '/dcim/sites/', 'POST'] as const
}

export function usePostDcimSitesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.dcim.sites.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.dcim.sites.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.dcim.sites.post>[0]
      options?: Parameters<typeof client.dcim.sites.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimSitesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.dcim.sites.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.dcim.sites.post>[0]
        options?: Parameters<typeof client.dcim.sites.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.dcim.sites.post>[0]
            options?: Parameters<typeof client.dcim.sites.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.sites.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimSitesIdIndexKey(params: Parameters<typeof client.dcim.sites>[0]) {
  return ['dcim', '/dcim/sites/{id}/', params] as const
}

export function useGetDcimSitesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimSitesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimSitesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.sites>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimSitesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.sites(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimSitesIdIndexKey() {
  return ['dcim', '/dcim/sites/{id}/', 'PUT'] as const
}

export function usePutDcimSitesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.sites>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimSitesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.sites>['put']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.sites>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.sites>['put']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.sites>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.sites(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteDcimSitesIdIndexKey() {
  return ['dcim', '/dcim/sites/{id}/', 'DELETE'] as const
}

export function useDeleteDcimSitesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimSitesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.sites>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.sites(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchDcimSitesIdIndexKey() {
  return ['dcim', '/dcim/sites/{id}/', 'PATCH'] as const
}

export function usePatchDcimSitesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimSitesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.dcim.sites>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim.sites(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimSitesIdGraphsIndexKey(params: Parameters<typeof client.dcim.sites>[0]) {
  return ['dcim', '/dcim/sites/{id}/graphs/', params] as const
}

export function useGetDcimSitesIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.sites>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimSitesIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.sites(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimSitesIdGraphsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.dcim.sites>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.dcim.sites>['graphs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimSitesIdGraphsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.dcim.sites>['graphs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim.sites(params).graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDcimVirtualChassisIndexKey(
  options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['dcim', '/dcim/virtual-chassis/', keyArgs] as const
}

export function useGetDcimVirtualChassisIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimVirtualChassisIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['virtual-chassis'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimVirtualChassisIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.dcim)['virtual-chassis']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimVirtualChassisIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['virtual-chassis'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDcimVirtualChassisIndexKey() {
  return ['dcim', '/dcim/virtual-chassis/', 'POST'] as const
}

export function usePostDcimVirtualChassisIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[0]
      options?: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDcimVirtualChassisIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.dcim)['virtual-chassis']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[0]
        options?: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[0]
            options?: Parameters<(typeof client.dcim)['virtual-chassis']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['virtual-chassis'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDcimVirtualChassisIdIndexKey(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
) {
  return ['dcim', '/dcim/virtual-chassis/{id}/', params] as const
}

export function useGetDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimVirtualChassisIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['virtual-chassis'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDcimVirtualChassisIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.dcim['virtual-chassis'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutDcimVirtualChassisIdIndexKey() {
  return ['dcim', '/dcim/virtual-chassis/{id}/', 'PUT'] as const
}

export function usePutDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutDcimVirtualChassisIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['virtual-chassis'](params).put(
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

export function getDeleteDcimVirtualChassisIdIndexKey() {
  return ['dcim', '/dcim/virtual-chassis/{id}/', 'DELETE'] as const
}

export function useDeleteDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteDcimVirtualChassisIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['virtual-chassis'](params).delete(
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

export function getPatchDcimVirtualChassisIdIndexKey() {
  return ['dcim', '/dcim/virtual-chassis/{id}/', 'PATCH'] as const
}

export function usePatchDcimVirtualChassisIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.dcim)['virtual-chassis']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchDcimVirtualChassisIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.dcim)['virtual-chassis']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.dcim['virtual-chassis'](params).patch(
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

export function getGetExtrasCustomFieldChoicesIndexKey() {
  return ['extras', '/extras/_custom_field_choices/'] as const
}

export function useGetExtrasCustomFieldChoicesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras._custom_field_choices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasCustomFieldChoicesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras._custom_field_choices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasCustomFieldChoicesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras._custom_field_choices.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasCustomFieldChoicesIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.extras._custom_field_choices.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras._custom_field_choices.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExtrasCustomFieldChoicesIdIndexKey(
  params: Parameters<typeof client.extras._custom_field_choices>[0],
) {
  return ['extras', '/extras/_custom_field_choices/{id}/', params] as const
}

export function useGetExtrasCustomFieldChoicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras._custom_field_choices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras._custom_field_choices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasCustomFieldChoicesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras._custom_field_choices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasCustomFieldChoicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras._custom_field_choices>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras._custom_field_choices>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasCustomFieldChoicesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras._custom_field_choices>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras._custom_field_choices(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExtrasConfigContextsIndexKey(
  options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/config-contexts/', keyArgs] as const
}

export function useGetExtrasConfigContextsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasConfigContextsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['config-contexts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasConfigContextsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['config-contexts']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasConfigContextsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['config-contexts']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['config-contexts'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExtrasConfigContextsIndexKey() {
  return ['extras', '/extras/config-contexts/', 'POST'] as const
}

export function usePostExtrasConfigContextsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['config-contexts']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['config-contexts']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.extras)['config-contexts']['post']>[0]
      options?: Parameters<(typeof client.extras)['config-contexts']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtrasConfigContextsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['config-contexts']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.extras)['config-contexts']['post']>[0]
        options?: Parameters<(typeof client.extras)['config-contexts']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.extras)['config-contexts']['post']>[0]
            options?: Parameters<(typeof client.extras)['config-contexts']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['config-contexts'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtrasConfigContextsIdIndexKey(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
) {
  return ['extras', '/extras/config-contexts/{id}/', params] as const
}

export function useGetExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasConfigContextsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['config-contexts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasConfigContextsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['config-contexts'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExtrasConfigContextsIdIndexKey() {
  return ['extras', '/extras/config-contexts/{id}/', 'PUT'] as const
}

export function usePutExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExtrasConfigContextsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['config-contexts'](params).put(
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

export function getDeleteExtrasConfigContextsIdIndexKey() {
  return ['extras', '/extras/config-contexts/{id}/', 'DELETE'] as const
}

export function useDeleteExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteExtrasConfigContextsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['config-contexts'](params).delete(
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

export function getPatchExtrasConfigContextsIdIndexKey() {
  return ['extras', '/extras/config-contexts/{id}/', 'PATCH'] as const
}

export function usePatchExtrasConfigContextsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['config-contexts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchExtrasConfigContextsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['config-contexts']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.extras)['config-contexts']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['config-contexts'](params).patch(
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

export function getGetExtrasExportTemplatesIndexKey(
  options?: Parameters<(typeof client.extras)['export-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/export-templates/', keyArgs] as const
}

export function useGetExtrasExportTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['export-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasExportTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['export-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasExportTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['export-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasExportTemplatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['export-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['export-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExtrasExportTemplatesIndexKey() {
  return ['extras', '/extras/export-templates/', 'POST'] as const
}

export function usePostExtrasExportTemplatesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['export-templates']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['export-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.extras)['export-templates']['post']>[0]
      options?: Parameters<(typeof client.extras)['export-templates']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtrasExportTemplatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['export-templates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.extras)['export-templates']['post']>[0]
        options?: Parameters<(typeof client.extras)['export-templates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.extras)['export-templates']['post']>[0]
            options?: Parameters<(typeof client.extras)['export-templates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['export-templates'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtrasExportTemplatesIdIndexKey(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
) {
  return ['extras', '/extras/export-templates/{id}/', params] as const
}

export function useGetExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasExportTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['export-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasExportTemplatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['export-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExtrasExportTemplatesIdIndexKey() {
  return ['extras', '/extras/export-templates/{id}/', 'PUT'] as const
}

export function usePutExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExtrasExportTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['export-templates'](params).put(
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

export function getDeleteExtrasExportTemplatesIdIndexKey() {
  return ['extras', '/extras/export-templates/{id}/', 'DELETE'] as const
}

export function useDeleteExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteExtrasExportTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.extras)['export-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['export-templates'](params).delete(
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

export function getPatchExtrasExportTemplatesIdIndexKey() {
  return ['extras', '/extras/export-templates/{id}/', 'PATCH'] as const
}

export function usePatchExtrasExportTemplatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['export-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchExtrasExportTemplatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['export-templates']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.extras)['export-templates']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['export-templates'](params).patch(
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

export function getGetExtrasGraphsIndexKey(
  options?: Parameters<typeof client.extras.graphs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/graphs/', keyArgs] as const
}

export function useGetExtrasGraphsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.graphs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasGraphsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasGraphsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.graphs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasGraphsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.extras.graphs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.graphs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExtrasGraphsIndexKey() {
  return ['extras', '/extras/graphs/', 'POST'] as const
}

export function usePostExtrasGraphsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.graphs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.graphs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.extras.graphs.post>[0]
      options?: Parameters<typeof client.extras.graphs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtrasGraphsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.extras.graphs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.extras.graphs.post>[0]
        options?: Parameters<typeof client.extras.graphs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.extras.graphs.post>[0]
            options?: Parameters<typeof client.extras.graphs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.graphs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtrasGraphsIdIndexKey(params: Parameters<typeof client.extras.graphs>[0]) {
  return ['extras', '/extras/graphs/{id}/', params] as const
}

export function useGetExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.graphs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasGraphsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.graphs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.graphs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasGraphsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.graphs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExtrasGraphsIdIndexKey() {
  return ['extras', '/extras/graphs/{id}/', 'PUT'] as const
}

export function usePutExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.graphs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.extras.graphs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExtrasGraphsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.graphs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.extras.graphs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.extras.graphs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.extras.graphs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.graphs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteExtrasGraphsIdIndexKey() {
  return ['extras', '/extras/graphs/{id}/', 'DELETE'] as const
}

export function useDeleteExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteExtrasGraphsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.extras.graphs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.graphs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchExtrasGraphsIdIndexKey() {
  return ['extras', '/extras/graphs/{id}/', 'PATCH'] as const
}

export function usePatchExtrasGraphsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.graphs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchExtrasGraphsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.graphs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.extras.graphs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.graphs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtrasImageAttachmentsIndexKey(
  options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/image-attachments/', keyArgs] as const
}

export function useGetExtrasImageAttachmentsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasImageAttachmentsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['image-attachments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasImageAttachmentsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['image-attachments']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasImageAttachmentsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['image-attachments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['image-attachments'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExtrasImageAttachmentsIndexKey() {
  return ['extras', '/extras/image-attachments/', 'POST'] as const
}

export function usePostExtrasImageAttachmentsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['image-attachments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['image-attachments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.extras)['image-attachments']['post']>[0]
      options?: Parameters<(typeof client.extras)['image-attachments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtrasImageAttachmentsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['image-attachments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.extras)['image-attachments']['post']>[0]
        options?: Parameters<(typeof client.extras)['image-attachments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.extras)['image-attachments']['post']>[0]
            options?: Parameters<(typeof client.extras)['image-attachments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['image-attachments'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtrasImageAttachmentsIdIndexKey(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
) {
  return ['extras', '/extras/image-attachments/{id}/', params] as const
}

export function useGetExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasImageAttachmentsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['image-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasImageAttachmentsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['image-attachments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExtrasImageAttachmentsIdIndexKey() {
  return ['extras', '/extras/image-attachments/{id}/', 'PUT'] as const
}

export function usePutExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExtrasImageAttachmentsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['image-attachments'](params).put(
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

export function getDeleteExtrasImageAttachmentsIdIndexKey() {
  return ['extras', '/extras/image-attachments/{id}/', 'DELETE'] as const
}

export function useDeleteExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteExtrasImageAttachmentsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['delete']>[0]
            options?: Parameters<
              ReturnType<(typeof client.extras)['image-attachments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['image-attachments'](params).delete(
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

export function getPatchExtrasImageAttachmentsIdIndexKey() {
  return ['extras', '/extras/image-attachments/{id}/', 'PATCH'] as const
}

export function usePatchExtrasImageAttachmentsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['image-attachments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchExtrasImageAttachmentsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['image-attachments']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.extras)['image-attachments']>['patch']>[0]
            options?: Parameters<
              ReturnType<(typeof client.extras)['image-attachments']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.extras['image-attachments'](params).patch(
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

export function getGetExtrasObjectChangesIndexKey(
  options?: Parameters<(typeof client.extras)['object-changes']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/object-changes/', keyArgs] as const
}

export function useGetExtrasObjectChangesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['object-changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasObjectChangesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['object-changes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasObjectChangesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.extras)['object-changes']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasObjectChangesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.extras)['object-changes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['object-changes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExtrasObjectChangesIdIndexKey(
  params: Parameters<(typeof client.extras)['object-changes']>[0],
) {
  return ['extras', '/extras/object-changes/{id}/', params] as const
}

export function useGetExtrasObjectChangesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['object-changes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['object-changes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasObjectChangesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['object-changes'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasObjectChangesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.extras)['object-changes']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.extras)['object-changes']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasObjectChangesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.extras)['object-changes']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras['object-changes'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExtrasReportsIndexKey() {
  return ['extras', '/extras/reports/'] as const
}

export function useGetExtrasReportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtrasReportsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasReportsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.reports.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.reports.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtrasReportsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.extras.reports.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.reports.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExtrasReportsIdIndexKey(params: Parameters<typeof client.extras.reports>[0]) {
  return ['extras', '/extras/reports/{id}/', params] as const
}

export function useGetExtrasReportsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasReportsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasReportsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.reports>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.reports>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasReportsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.reports>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.reports(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExtrasReportsIdRunIndexKey() {
  return ['extras', '/extras/reports/{id}/run/', 'POST'] as const
}

export function usePostExtrasReportsIdRunIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.reports>['run']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.reports>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.reports>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtrasReportsIdRunIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.reports>['run']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[0]
        options?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[0]
            options?: Parameters<ReturnType<typeof client.extras.reports>['run']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.reports(params).run.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtrasScriptsIndexKey() {
  return ['extras', '/extras/scripts/'] as const
}

export function useGetExtrasScriptsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.scripts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.scripts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtrasScriptsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.scripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasScriptsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.scripts.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.scripts.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetExtrasScriptsIndexKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.extras.scripts.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.scripts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExtrasScriptsIdIndexKey(params: Parameters<typeof client.extras.scripts>[0]) {
  return ['extras', '/extras/scripts/{id}/', params] as const
}

export function useGetExtrasScriptsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.scripts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.scripts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasScriptsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.scripts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasScriptsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.scripts>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.scripts>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasScriptsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.scripts>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.scripts(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetExtrasTagsIndexKey(options?: Parameters<typeof client.extras.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['extras', '/extras/tags/', keyArgs] as const
}

export function useGetExtrasTagsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasTagsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasTagsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.extras.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasTagsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.extras.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostExtrasTagsIndexKey() {
  return ['extras', '/extras/tags/', 'POST'] as const
}

export function usePostExtrasTagsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.extras.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.extras.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.extras.tags.post>[0]
      options?: Parameters<typeof client.extras.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostExtrasTagsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.extras.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.extras.tags.post>[0]
        options?: Parameters<typeof client.extras.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.extras.tags.post>[0]
            options?: Parameters<typeof client.extras.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetExtrasTagsIdIndexKey(params: Parameters<typeof client.extras.tags>[0]) {
  return ['extras', '/extras/tags/{id}/', params] as const
}

export function useGetExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasTagsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.extras.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetExtrasTagsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.extras.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutExtrasTagsIdIndexKey() {
  return ['extras', '/extras/tags/{id}/', 'PUT'] as const
}

export function usePutExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.extras.tags>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutExtrasTagsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.tags>['put']>[0]
        options?: Parameters<ReturnType<typeof client.extras.tags>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.extras.tags>['put']>[0]
            options?: Parameters<ReturnType<typeof client.extras.tags>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.tags(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteExtrasTagsIdIndexKey() {
  return ['extras', '/extras/tags/{id}/', 'DELETE'] as const
}

export function useDeleteExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteExtrasTagsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.extras.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchExtrasTagsIdIndexKey() {
  return ['extras', '/extras/tags/{id}/', 'PATCH'] as const
}

export function usePatchExtrasTagsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.extras.tags>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.extras.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.tags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.extras.tags>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchExtrasTagsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.extras.tags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.extras.tags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.extras.tags>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.extras.tags>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.extras.tags>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.extras.tags(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamAggregatesIndexKey(
  options?: Parameters<typeof client.ipam.aggregates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/aggregates/', keyArgs] as const
}

export function useGetIpamAggregatesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.aggregates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamAggregatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.aggregates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamAggregatesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.aggregates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamAggregatesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ipam.aggregates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.aggregates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamAggregatesIndexKey() {
  return ['ipam', '/ipam/aggregates/', 'POST'] as const
}

export function usePostIpamAggregatesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.aggregates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.aggregates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ipam.aggregates.post>[0]
      options?: Parameters<typeof client.ipam.aggregates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamAggregatesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ipam.aggregates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ipam.aggregates.post>[0]
        options?: Parameters<typeof client.ipam.aggregates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ipam.aggregates.post>[0]
            options?: Parameters<typeof client.ipam.aggregates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.aggregates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamAggregatesIdIndexKey(
  params: Parameters<typeof client.ipam.aggregates>[0],
) {
  return ['ipam', '/ipam/aggregates/{id}/', params] as const
}

export function useGetIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.aggregates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamAggregatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.aggregates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.aggregates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamAggregatesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.aggregates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamAggregatesIdIndexKey() {
  return ['ipam', '/ipam/aggregates/{id}/', 'PUT'] as const
}

export function usePutIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamAggregatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.aggregates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.aggregates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamAggregatesIdIndexKey() {
  return ['ipam', '/ipam/aggregates/{id}/', 'DELETE'] as const
}

export function useDeleteIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamAggregatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.aggregates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.aggregates(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpamAggregatesIdIndexKey() {
  return ['ipam', '/ipam/aggregates/{id}/', 'PATCH'] as const
}

export function usePatchIpamAggregatesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.aggregates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamAggregatesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.aggregates>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.aggregates>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.aggregates(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamIpAddressesIndexKey(
  options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/ip-addresses/', keyArgs] as const
}

export function useGetIpamIpAddressesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamIpAddressesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['ip-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamIpAddressesIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ipam)['ip-addresses']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamIpAddressesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['ip-addresses'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamIpAddressesIndexKey() {
  return ['ipam', '/ipam/ip-addresses/', 'POST'] as const
}

export function usePostIpamIpAddressesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ipam)['ip-addresses']['post']>[0]
      options?: Parameters<(typeof client.ipam)['ip-addresses']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamIpAddressesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ipam)['ip-addresses']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ipam)['ip-addresses']['post']>[0]
        options?: Parameters<(typeof client.ipam)['ip-addresses']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ipam)['ip-addresses']['post']>[0]
            options?: Parameters<(typeof client.ipam)['ip-addresses']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['ip-addresses'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamIpAddressesIdIndexKey(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
) {
  return ['ipam', '/ipam/ip-addresses/{id}/', params] as const
}

export function useGetIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamIpAddressesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['ip-addresses'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamIpAddressesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['ip-addresses'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamIpAddressesIdIndexKey() {
  return ['ipam', '/ipam/ip-addresses/{id}/', 'PUT'] as const
}

export function usePutIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamIpAddressesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['ip-addresses'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamIpAddressesIdIndexKey() {
  return ['ipam', '/ipam/ip-addresses/{id}/', 'DELETE'] as const
}

export function useDeleteIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamIpAddressesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['ip-addresses'](params).delete(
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

export function getPatchIpamIpAddressesIdIndexKey() {
  return ['ipam', '/ipam/ip-addresses/{id}/', 'PATCH'] as const
}

export function usePatchIpamIpAddressesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['ip-addresses']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamIpAddressesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.ipam)['ip-addresses']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['ip-addresses'](params).patch(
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

export function getGetIpamPrefixesIndexKey(
  options?: Parameters<typeof client.ipam.prefixes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/prefixes/', keyArgs] as const
}

export function useGetIpamPrefixesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.prefixes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.prefixes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamPrefixesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.prefixes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ipam.prefixes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.prefixes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamPrefixesIndexKey() {
  return ['ipam', '/ipam/prefixes/', 'POST'] as const
}

export function usePostIpamPrefixesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.prefixes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.prefixes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ipam.prefixes.post>[0]
      options?: Parameters<typeof client.ipam.prefixes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamPrefixesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ipam.prefixes.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ipam.prefixes.post>[0]
        options?: Parameters<typeof client.ipam.prefixes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ipam.prefixes.post>[0]
            options?: Parameters<typeof client.ipam.prefixes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.prefixes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamPrefixesIdIndexKey(params: Parameters<typeof client.ipam.prefixes>[0]) {
  return ['ipam', '/ipam/prefixes/{id}/', params] as const
}

export function useGetIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.prefixes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.prefixes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamPrefixesIdIndexKey() {
  return ['ipam', '/ipam/prefixes/{id}/', 'PUT'] as const
}

export function usePutIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamPrefixesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.prefixes>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.prefixes(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamPrefixesIdIndexKey() {
  return ['ipam', '/ipam/prefixes/{id}/', 'DELETE'] as const
}

export function useDeleteIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamPrefixesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.prefixes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.prefixes(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpamPrefixesIdIndexKey() {
  return ['ipam', '/ipam/prefixes/{id}/', 'PATCH'] as const
}

export function usePatchIpamPrefixesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamPrefixesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.prefixes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.prefixes(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamPrefixesIdAvailableIpsIndexKey(
  params: Parameters<typeof client.ipam.prefixes>[0],
) {
  return ['ipam', '/ipam/prefixes/{id}/available-ips/', params] as const
}

export function useGetIpamPrefixesIdAvailableIpsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIdAvailableIpsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam
          .prefixes(params)
          ['available-ips'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamPrefixesIdAvailableIpsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIdAvailableIpsIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam
          .prefixes(params)
          ['available-ips'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamPrefixesIdAvailableIpsIndexKey() {
  return ['ipam', '/ipam/prefixes/{id}/available-ips/', 'POST'] as const
}

export function usePostIpamPrefixesIdAvailableIpsIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamPrefixesIdAvailableIpsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-ips']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.ipam.prefixes>['available-ips']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam
          .prefixes(params)
          ['available-ips'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamPrefixesIdAvailablePrefixesIndexKey(
  params: Parameters<typeof client.ipam.prefixes>[0],
) {
  return ['ipam', '/ipam/prefixes/{id}/available-prefixes/', params] as const
}

export function useGetIpamPrefixesIdAvailablePrefixesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIdAvailablePrefixesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam
          .prefixes(params)
          ['available-prefixes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamPrefixesIdAvailablePrefixesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamPrefixesIdAvailablePrefixesIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam
          .prefixes(params)
          ['available-prefixes'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamPrefixesIdAvailablePrefixesIndexKey() {
  return ['ipam', '/ipam/prefixes/{id}/available-prefixes/', 'POST'] as const
}

export function usePostIpamPrefixesIdAvailablePrefixesIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.prefixes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamPrefixesIdAvailablePrefixesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']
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
              ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.ipam.prefixes>['available-prefixes']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam
          .prefixes(params)
          ['available-prefixes'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamRirsIndexKey(options?: Parameters<typeof client.ipam.rirs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/rirs/', keyArgs] as const
}

export function useGetIpamRirsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.rirs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRirsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.rirs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamRirsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.rirs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRirsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ipam.rirs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.rirs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamRirsIndexKey() {
  return ['ipam', '/ipam/rirs/', 'POST'] as const
}

export function usePostIpamRirsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.rirs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.rirs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ipam.rirs.post>[0]
      options?: Parameters<typeof client.ipam.rirs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamRirsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ipam.rirs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ipam.rirs.post>[0]
        options?: Parameters<typeof client.ipam.rirs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ipam.rirs.post>[0]
            options?: Parameters<typeof client.ipam.rirs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.rirs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamRirsIdIndexKey(params: Parameters<typeof client.ipam.rirs>[0]) {
  return ['ipam', '/ipam/rirs/{id}/', params] as const
}

export function useGetIpamRirsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.rirs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRirsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.rirs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamRirsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.rirs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRirsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.rirs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamRirsIdIndexKey() {
  return ['ipam', '/ipam/rirs/{id}/', 'PUT'] as const
}

export function usePutIpamRirsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamRirsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.rirs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.rirs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamRirsIdIndexKey() {
  return ['ipam', '/ipam/rirs/{id}/', 'DELETE'] as const
}

export function useDeleteIpamRirsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamRirsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.rirs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.rirs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpamRirsIdIndexKey() {
  return ['ipam', '/ipam/rirs/{id}/', 'PATCH'] as const
}

export function usePatchIpamRirsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.rirs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamRirsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.rirs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.rirs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.rirs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamRolesIndexKey(options?: Parameters<typeof client.ipam.roles.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/roles/', keyArgs] as const
}

export function useGetIpamRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.roles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ipam.roles.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.roles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamRolesIndexKey() {
  return ['ipam', '/ipam/roles/', 'POST'] as const
}

export function usePostIpamRolesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.roles.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.roles.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ipam.roles.post>[0]
      options?: Parameters<typeof client.ipam.roles.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamRolesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ipam.roles.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ipam.roles.post>[0]
        options?: Parameters<typeof client.ipam.roles.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ipam.roles.post>[0]
            options?: Parameters<typeof client.ipam.roles.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.roles.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamRolesIdIndexKey(params: Parameters<typeof client.ipam.roles>[0]) {
  return ['ipam', '/ipam/roles/{id}/', params] as const
}

export function useGetIpamRolesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamRolesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.roles>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.roles(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamRolesIdIndexKey() {
  return ['ipam', '/ipam/roles/{id}/', 'PUT'] as const
}

export function usePutIpamRolesIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.roles>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.roles>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.roles>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.roles>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.roles>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.roles(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamRolesIdIndexKey() {
  return ['ipam', '/ipam/roles/{id}/', 'DELETE'] as const
}

export function useDeleteIpamRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.roles>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.roles(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpamRolesIdIndexKey() {
  return ['ipam', '/ipam/roles/{id}/', 'PATCH'] as const
}

export function usePatchIpamRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.roles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.roles>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.roles>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.roles(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamServicesIndexKey(
  options?: Parameters<typeof client.ipam.services.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/services/', keyArgs] as const
}

export function useGetIpamServicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamServicesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamServicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.services.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamServicesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ipam.services.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.services.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamServicesIndexKey() {
  return ['ipam', '/ipam/services/', 'POST'] as const
}

export function usePostIpamServicesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.services.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.services.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ipam.services.post>[0]
      options?: Parameters<typeof client.ipam.services.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamServicesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ipam.services.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ipam.services.post>[0]
        options?: Parameters<typeof client.ipam.services.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ipam.services.post>[0]
            options?: Parameters<typeof client.ipam.services.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.services.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamServicesIdIndexKey(params: Parameters<typeof client.ipam.services>[0]) {
  return ['ipam', '/ipam/services/{id}/', params] as const
}

export function useGetIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamServicesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.services>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamServicesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.services(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamServicesIdIndexKey() {
  return ['ipam', '/ipam/services/{id}/', 'PUT'] as const
}

export function usePutIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.services>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamServicesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.services>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.services>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.services>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.services>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.services(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamServicesIdIndexKey() {
  return ['ipam', '/ipam/services/{id}/', 'DELETE'] as const
}

export function useDeleteIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamServicesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.services>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.services(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpamServicesIdIndexKey() {
  return ['ipam', '/ipam/services/{id}/', 'PATCH'] as const
}

export function usePatchIpamServicesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.services>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.services>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.services>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.services>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamServicesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.services>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.services>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.services>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.services>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.services>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.services(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamVlanGroupsIndexKey(
  options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/vlan-groups/', keyArgs] as const
}

export function useGetIpamVlanGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlanGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['vlan-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamVlanGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.ipam)['vlan-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlanGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['vlan-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamVlanGroupsIndexKey() {
  return ['ipam', '/ipam/vlan-groups/', 'POST'] as const
}

export function usePostIpamVlanGroupsIndex<
  TError = Exclude<Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.ipam)['vlan-groups']['post']>[0]
      options?: Parameters<(typeof client.ipam)['vlan-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamVlanGroupsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.ipam)['vlan-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.ipam)['vlan-groups']['post']>[0]
        options?: Parameters<(typeof client.ipam)['vlan-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.ipam)['vlan-groups']['post']>[0]
            options?: Parameters<(typeof client.ipam)['vlan-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['vlan-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamVlanGroupsIdIndexKey(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
) {
  return ['ipam', '/ipam/vlan-groups/{id}/', params] as const
}

export function useGetIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlanGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['vlan-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlanGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam['vlan-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamVlanGroupsIdIndexKey() {
  return ['ipam', '/ipam/vlan-groups/{id}/', 'PUT'] as const
}

export function usePutIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamVlanGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['vlan-groups'](params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamVlanGroupsIdIndexKey() {
  return ['ipam', '/ipam/vlan-groups/{id}/', 'DELETE'] as const
}

export function useDeleteIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamVlanGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['vlan-groups'](params).delete(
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

export function getPatchIpamVlanGroupsIdIndexKey() {
  return ['ipam', '/ipam/vlan-groups/{id}/', 'PATCH'] as const
}

export function usePatchIpamVlanGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.ipam)['vlan-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamVlanGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.ipam)['vlan-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam['vlan-groups'](params).patch(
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

export function getGetIpamVlansIndexKey(options?: Parameters<typeof client.ipam.vlans.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/vlans/', keyArgs] as const
}

export function useGetIpamVlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.vlans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlansIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vlans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamVlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.vlans.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlansIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ipam.vlans.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vlans.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamVlansIndexKey() {
  return ['ipam', '/ipam/vlans/', 'POST'] as const
}

export function usePostIpamVlansIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vlans.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.vlans.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ipam.vlans.post>[0]
      options?: Parameters<typeof client.ipam.vlans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamVlansIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ipam.vlans.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ipam.vlans.post>[0]
        options?: Parameters<typeof client.ipam.vlans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ipam.vlans.post>[0]
            options?: Parameters<typeof client.ipam.vlans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vlans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamVlansIdIndexKey(params: Parameters<typeof client.ipam.vlans>[0]) {
  return ['ipam', '/ipam/vlans/{id}/', params] as const
}

export function useGetIpamVlansIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.vlans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlansIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vlans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamVlansIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.vlans>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVlansIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vlans(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamVlansIdIndexKey() {
  return ['ipam', '/ipam/vlans/{id}/', 'PUT'] as const
}

export function usePutIpamVlansIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamVlansIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.vlans>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vlans(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamVlansIdIndexKey() {
  return ['ipam', '/ipam/vlans/{id}/', 'DELETE'] as const
}

export function useDeleteIpamVlansIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamVlansIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.vlans>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vlans(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpamVlansIdIndexKey() {
  return ['ipam', '/ipam/vlans/{id}/', 'PATCH'] as const
}

export function usePatchIpamVlansIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.vlans>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamVlansIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vlans>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.vlans>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vlans(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamVrfsIndexKey(options?: Parameters<typeof client.ipam.vrfs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ipam', '/ipam/vrfs/', keyArgs] as const
}

export function useGetIpamVrfsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.vrfs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVrfsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vrfs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamVrfsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.ipam.vrfs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVrfsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.ipam.vrfs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vrfs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostIpamVrfsIndexKey() {
  return ['ipam', '/ipam/vrfs/', 'POST'] as const
}

export function usePostIpamVrfsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.ipam.vrfs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.ipam.vrfs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.ipam.vrfs.post>[0]
      options?: Parameters<typeof client.ipam.vrfs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostIpamVrfsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.ipam.vrfs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.ipam.vrfs.post>[0]
        options?: Parameters<typeof client.ipam.vrfs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.ipam.vrfs.post>[0]
            options?: Parameters<typeof client.ipam.vrfs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vrfs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetIpamVrfsIdIndexKey(params: Parameters<typeof client.ipam.vrfs>[0]) {
  return ['ipam', '/ipam/vrfs/{id}/', params] as const
}

export function useGetIpamVrfsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.vrfs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVrfsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vrfs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIpamVrfsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.ipam.vrfs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIpamVrfsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.ipam.vrfs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutIpamVrfsIdIndexKey() {
  return ['ipam', '/ipam/vrfs/{id}/', 'PUT'] as const
}

export function usePutIpamVrfsIdIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>['error'], null>,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutIpamVrfsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.vrfs>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vrfs(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteIpamVrfsIdIndexKey() {
  return ['ipam', '/ipam/vrfs/{id}/', 'DELETE'] as const
}

export function useDeleteIpamVrfsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteIpamVrfsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.vrfs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vrfs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchIpamVrfsIdIndexKey() {
  return ['ipam', '/ipam/vrfs/{id}/', 'PATCH'] as const
}

export function usePatchIpamVrfsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.ipam.vrfs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchIpamVrfsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.ipam.vrfs>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.ipam.vrfs>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.ipam.vrfs(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecretsGenerateRsaKeyPairIndexKey() {
  return ['secrets', '/secrets/generate-rsa-key-pair/'] as const
}

export function useGetSecretsGenerateRsaKeyPairIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.secrets)['generate-rsa-key-pair']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsGenerateRsaKeyPairIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets['generate-rsa-key-pair'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecretsGenerateRsaKeyPairIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.secrets)['generate-rsa-key-pair']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsGenerateRsaKeyPairIndexKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.secrets)['generate-rsa-key-pair']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets['generate-rsa-key-pair'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecretsGetSessionKeyIndexKey() {
  return ['secrets', '/secrets/get-session-key/', 'POST'] as const
}

export function usePostSecretsGetSessionKeyIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['get-session-key']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['get-session-key']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.secrets)['get-session-key']['post']>[0]
      options?: Parameters<(typeof client.secrets)['get-session-key']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecretsGetSessionKeyIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.secrets)['get-session-key']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.secrets)['get-session-key']['post']>[0]
        options?: Parameters<(typeof client.secrets)['get-session-key']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.secrets)['get-session-key']['post']>[0]
            options?: Parameters<(typeof client.secrets)['get-session-key']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets['get-session-key'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecretsSecretRolesIndexKey(
  options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets/secret-roles/', keyArgs] as const
}

export function useGetSecretsSecretRolesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets['secret-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecretsSecretRolesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.secrets)['secret-roles']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretRolesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.secrets)['secret-roles']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets['secret-roles'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecretsSecretRolesIndexKey() {
  return ['secrets', '/secrets/secret-roles/', 'POST'] as const
}

export function usePostSecretsSecretRolesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.secrets)['secret-roles']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.secrets)['secret-roles']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.secrets)['secret-roles']['post']>[0]
      options?: Parameters<(typeof client.secrets)['secret-roles']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecretsSecretRolesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.secrets)['secret-roles']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.secrets)['secret-roles']['post']>[0]
        options?: Parameters<(typeof client.secrets)['secret-roles']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.secrets)['secret-roles']['post']>[0]
            options?: Parameters<(typeof client.secrets)['secret-roles']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets['secret-roles'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecretsSecretRolesIdIndexKey(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
) {
  return ['secrets', '/secrets/secret-roles/{id}/', params] as const
}

export function useGetSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets['secret-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretRolesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets['secret-roles'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSecretsSecretRolesIdIndexKey() {
  return ['secrets', '/secrets/secret-roles/{id}/', 'PUT'] as const
}

export function usePutSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSecretsSecretRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets['secret-roles'](params).put(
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

export function getDeleteSecretsSecretRolesIdIndexKey() {
  return ['secrets', '/secrets/secret-roles/{id}/', 'DELETE'] as const
}

export function useDeleteSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecretsSecretRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets['secret-roles'](params).delete(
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

export function getPatchSecretsSecretRolesIdIndexKey() {
  return ['secrets', '/secrets/secret-roles/{id}/', 'PATCH'] as const
}

export function usePatchSecretsSecretRolesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.secrets)['secret-roles']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSecretsSecretRolesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.secrets)['secret-roles']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets['secret-roles'](params).patch(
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

export function getGetSecretsSecretsIndexKey(
  options?: Parameters<typeof client.secrets.secrets.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['secrets', '/secrets/secrets/', keyArgs] as const
}

export function useGetSecretsSecretsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.secrets.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecretsSecretsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.secrets.secrets.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.secrets.secrets.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.secrets.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSecretsSecretsIndexKey() {
  return ['secrets', '/secrets/secrets/', 'POST'] as const
}

export function usePostSecretsSecretsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.secrets.secrets.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.secrets.secrets.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.secrets.secrets.post>[0]
      options?: Parameters<typeof client.secrets.secrets.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSecretsSecretsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.secrets.secrets.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.secrets.secrets.post>[0]
        options?: Parameters<typeof client.secrets.secrets.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.secrets.secrets.post>[0]
            options?: Parameters<typeof client.secrets.secrets.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets.secrets.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSecretsSecretsIdIndexKey(
  params: Parameters<typeof client.secrets.secrets>[0],
) {
  return ['secrets', '/secrets/secrets/{id}/', params] as const
}

export function useGetSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.secrets.secrets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.secrets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.secrets.secrets>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSecretsSecretsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.secrets.secrets(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutSecretsSecretsIdIndexKey() {
  return ['secrets', '/secrets/secrets/{id}/', 'PUT'] as const
}

export function usePutSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutSecretsSecretsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[0]
        options?: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[0]
            options?: Parameters<ReturnType<typeof client.secrets.secrets>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets.secrets(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteSecretsSecretsIdIndexKey() {
  return ['secrets', '/secrets/secrets/{id}/', 'DELETE'] as const
}

export function useDeleteSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteSecretsSecretsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.secrets.secrets>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets.secrets(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchSecretsSecretsIdIndexKey() {
  return ['secrets', '/secrets/secrets/{id}/', 'PATCH'] as const
}

export function usePatchSecretsSecretsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.secrets.secrets>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSecretsSecretsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.secrets.secrets>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.secrets.secrets>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.secrets.secrets(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTenancyTenantGroupsIndexKey(
  options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tenancy', '/tenancy/tenant-groups/', keyArgs] as const
}

export function useGetTenancyTenantGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy['tenant-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTenancyTenantGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.tenancy)['tenant-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy['tenant-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTenancyTenantGroupsIndexKey() {
  return ['tenancy', '/tenancy/tenant-groups/', 'POST'] as const
}

export function usePostTenancyTenantGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[0]
      options?: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTenancyTenantGroupsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.tenancy)['tenant-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[0]
        options?: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[0]
            options?: Parameters<(typeof client.tenancy)['tenant-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy['tenant-groups'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTenancyTenantGroupsIdIndexKey(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
) {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', params] as const
}

export function useGetTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy['tenant-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy['tenant-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTenancyTenantGroupsIdIndexKey() {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', 'PUT'] as const
}

export function usePutTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTenancyTenantGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy['tenant-groups'](params).put(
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

export function getDeleteTenancyTenantGroupsIdIndexKey() {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', 'DELETE'] as const
}

export function useDeleteTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTenancyTenantGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy['tenant-groups'](params).delete(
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

export function getPatchTenancyTenantGroupsIdIndexKey() {
  return ['tenancy', '/tenancy/tenant-groups/{id}/', 'PATCH'] as const
}

export function usePatchTenancyTenantGroupsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.tenancy)['tenant-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTenancyTenantGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[0]
        options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[0]
            options?: Parameters<ReturnType<(typeof client.tenancy)['tenant-groups']>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy['tenant-groups'](params).patch(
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

export function getGetTenancyTenantsIndexKey(
  options?: Parameters<typeof client.tenancy.tenants.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['tenancy', '/tenancy/tenants/', keyArgs] as const
}

export function useGetTenancyTenantsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tenancy.tenants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy.tenants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTenancyTenantsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.tenancy.tenants.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.tenancy.tenants.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy.tenants.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostTenancyTenantsIndexKey() {
  return ['tenancy', '/tenancy/tenants/', 'POST'] as const
}

export function usePostTenancyTenantsIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.tenancy.tenants.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.tenancy.tenants.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.tenancy.tenants.post>[0]
      options?: Parameters<typeof client.tenancy.tenants.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostTenancyTenantsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.tenancy.tenants.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.tenancy.tenants.post>[0]
        options?: Parameters<typeof client.tenancy.tenants.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.tenancy.tenants.post>[0]
            options?: Parameters<typeof client.tenancy.tenants.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy.tenants.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetTenancyTenantsIdIndexKey(
  params: Parameters<typeof client.tenancy.tenants>[0],
) {
  return ['tenancy', '/tenancy/tenants/{id}/', params] as const
}

export function useGetTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tenancy.tenants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy.tenants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.tenancy.tenants>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetTenancyTenantsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.tenancy.tenants(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutTenancyTenantsIdIndexKey() {
  return ['tenancy', '/tenancy/tenants/{id}/', 'PUT'] as const
}

export function usePutTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutTenancyTenantsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[0]
        options?: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[0]
            options?: Parameters<ReturnType<typeof client.tenancy.tenants>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy.tenants(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteTenancyTenantsIdIndexKey() {
  return ['tenancy', '/tenancy/tenants/{id}/', 'DELETE'] as const
}

export function useDeleteTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteTenancyTenantsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.tenancy.tenants>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy.tenants(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchTenancyTenantsIdIndexKey() {
  return ['tenancy', '/tenancy/tenants/{id}/', 'PATCH'] as const
}

export function usePatchTenancyTenantsIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.tenancy.tenants>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchTenancyTenantsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.tenancy.tenants>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.tenancy.tenants>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.tenancy.tenants(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualizationClusterGroupsIndexKey(
  options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/cluster-groups/', keyArgs] as const
}

export function useGetVirtualizationClusterGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization['cluster-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationClusterGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.virtualization)['cluster-groups']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterGroupsIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization['cluster-groups'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualizationClusterGroupsIndexKey() {
  return ['virtualization', '/virtualization/cluster-groups/', 'POST'] as const
}

export function usePostVirtualizationClusterGroupsIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[0]
      options?: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualizationClusterGroupsIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['cluster-groups']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[0]
        options?: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[0]
            options?: Parameters<(typeof client.virtualization)['cluster-groups']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-groups'].post(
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

export function getGetVirtualizationClusterGroupsIdIndexKey(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
) {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', params] as const
}

export function useGetVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.virtualization['cluster-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterGroupsIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.virtualization['cluster-groups'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVirtualizationClusterGroupsIdIndexKey() {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', 'PUT'] as const
}

export function usePutVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVirtualizationClusterGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-groups']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-groups'](params).put(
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

export function getDeleteVirtualizationClusterGroupsIdIndexKey() {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', 'DELETE'] as const
}

export function useDeleteVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualizationClusterGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']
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
              ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-groups']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-groups'](params).delete(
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

export function getPatchVirtualizationClusterGroupsIdIndexKey() {
  return ['virtualization', '/virtualization/cluster-groups/{id}/', 'PATCH'] as const
}

export function usePatchVirtualizationClusterGroupsIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-groups']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVirtualizationClusterGroupsIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']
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
              ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-groups']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-groups'](params).patch(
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

export function getGetVirtualizationClusterTypesIndexKey(
  options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/cluster-types/', keyArgs] as const
}

export function useGetVirtualizationClusterTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterTypesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization['cluster-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationClusterTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.virtualization)['cluster-types']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterTypesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization['cluster-types'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualizationClusterTypesIndexKey() {
  return ['virtualization', '/virtualization/cluster-types/', 'POST'] as const
}

export function usePostVirtualizationClusterTypesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.virtualization)['cluster-types']['post']>[0]
      options?: Parameters<(typeof client.virtualization)['cluster-types']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualizationClusterTypesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['cluster-types']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.virtualization)['cluster-types']['post']>[0]
        options?: Parameters<(typeof client.virtualization)['cluster-types']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.virtualization)['cluster-types']['post']>[0]
            options?: Parameters<(typeof client.virtualization)['cluster-types']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-types'].post(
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

export function getGetVirtualizationClusterTypesIdIndexKey(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
) {
  return ['virtualization', '/virtualization/cluster-types/{id}/', params] as const
}

export function useGetVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterTypesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.virtualization['cluster-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClusterTypesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.virtualization['cluster-types'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVirtualizationClusterTypesIdIndexKey() {
  return ['virtualization', '/virtualization/cluster-types/{id}/', 'PUT'] as const
}

export function usePutVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVirtualizationClusterTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['put']>[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-types']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-types'](params).put(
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

export function getDeleteVirtualizationClusterTypesIdIndexKey() {
  return ['virtualization', '/virtualization/cluster-types/{id}/', 'DELETE'] as const
}

export function useDeleteVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-types']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualizationClusterTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-types']>['delete']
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
              ReturnType<(typeof client.virtualization)['cluster-types']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-types']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-types'](params).delete(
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

export function getPatchVirtualizationClusterTypesIdIndexKey() {
  return ['virtualization', '/virtualization/cluster-types/{id}/', 'PATCH'] as const
}

export function usePatchVirtualizationClusterTypesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['cluster-types']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-types']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVirtualizationClusterTypesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['cluster-types']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['cluster-types']>['patch']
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
              ReturnType<(typeof client.virtualization)['cluster-types']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['cluster-types']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['cluster-types'](params).patch(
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

export function getGetVirtualizationClustersIndexKey(
  options?: Parameters<typeof client.virtualization.clusters.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/clusters/', keyArgs] as const
}

export function useGetVirtualizationClustersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.virtualization.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClustersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationClustersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.virtualization.clusters.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClustersIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.virtualization.clusters.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.clusters.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualizationClustersIndexKey() {
  return ['virtualization', '/virtualization/clusters/', 'POST'] as const
}

export function usePostVirtualizationClustersIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.clusters.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.clusters.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.virtualization.clusters.post>[0]
      options?: Parameters<typeof client.virtualization.clusters.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualizationClustersIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.virtualization.clusters.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.virtualization.clusters.post>[0]
        options?: Parameters<typeof client.virtualization.clusters.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.virtualization.clusters.post>[0]
            options?: Parameters<typeof client.virtualization.clusters.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization.clusters.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualizationClustersIdIndexKey(
  params: Parameters<typeof client.virtualization.clusters>[0],
) {
  return ['virtualization', '/virtualization/clusters/{id}/', params] as const
}

export function useGetVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualization.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClustersIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualization.clusters>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationClustersIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.clusters(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVirtualizationClustersIdIndexKey() {
  return ['virtualization', '/virtualization/clusters/{id}/', 'PUT'] as const
}

export function usePutVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVirtualizationClustersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[0]
            options?: Parameters<ReturnType<typeof client.virtualization.clusters>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization
          .clusters(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVirtualizationClustersIdIndexKey() {
  return ['virtualization', '/virtualization/clusters/{id}/', 'DELETE'] as const
}

export function useDeleteVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualizationClustersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.virtualization.clusters>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization
          .clusters(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVirtualizationClustersIdIndexKey() {
  return ['virtualization', '/virtualization/clusters/{id}/', 'PATCH'] as const
}

export function usePatchVirtualizationClustersIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.clusters>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVirtualizationClustersIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.clusters>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.virtualization.clusters>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization
          .clusters(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualizationInterfacesIndexKey(
  options?: Parameters<typeof client.virtualization.interfaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/interfaces/', keyArgs] as const
}

export function useGetVirtualizationInterfacesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.interfaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.virtualization.interfaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationInterfacesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.interfaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationInterfacesIndex<
  TError = Exclude<Awaited<ReturnType<typeof client.virtualization.interfaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.virtualization.interfaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationInterfacesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.virtualization.interfaces.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.interfaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualizationInterfacesIndexKey() {
  return ['virtualization', '/virtualization/interfaces/', 'POST'] as const
}

export function usePostVirtualizationInterfacesIndex<
  TError = Exclude<
    Awaited<ReturnType<typeof client.virtualization.interfaces.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.virtualization.interfaces.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.virtualization.interfaces.post>[0]
      options?: Parameters<typeof client.virtualization.interfaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualizationInterfacesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.virtualization.interfaces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.virtualization.interfaces.post>[0]
        options?: Parameters<typeof client.virtualization.interfaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.virtualization.interfaces.post>[0]
            options?: Parameters<typeof client.virtualization.interfaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization.interfaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualizationInterfacesIdIndexKey(
  params: Parameters<typeof client.virtualization.interfaces>[0],
) {
  return ['virtualization', '/virtualization/interfaces/{id}/', params] as const
}

export function useGetVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationInterfacesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.interfaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationInterfacesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization.interfaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVirtualizationInterfacesIdIndexKey() {
  return ['virtualization', '/virtualization/interfaces/{id}/', 'PUT'] as const
}

export function usePutVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVirtualizationInterfacesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[0]
            options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization
          .interfaces(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteVirtualizationInterfacesIdIndexKey() {
  return ['virtualization', '/virtualization/interfaces/{id}/', 'DELETE'] as const
}

export function useDeleteVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualizationInterfacesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization
          .interfaces(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchVirtualizationInterfacesIdIndexKey() {
  return ['virtualization', '/virtualization/interfaces/{id}/', 'PATCH'] as const
}

export function usePatchVirtualizationInterfacesIdIndex<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.virtualization.interfaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVirtualizationInterfacesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.virtualization.interfaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.virtualization.interfaces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization
          .interfaces(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetVirtualizationVirtualMachinesIndexKey(
  options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['virtualization', '/virtualization/virtual-machines/', keyArgs] as const
}

export function useGetVirtualizationVirtualMachinesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationVirtualMachinesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization['virtual-machines'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationVirtualMachinesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.virtualization)['virtual-machines']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationVirtualMachinesIndexKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.virtualization['virtual-machines'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostVirtualizationVirtualMachinesIndexKey() {
  return ['virtualization', '/virtualization/virtual-machines/', 'POST'] as const
}

export function usePostVirtualizationVirtualMachinesIndex<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[0]
      options?: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVirtualizationVirtualMachinesIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.virtualization)['virtual-machines']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[0]
        options?: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[0]
            options?: Parameters<(typeof client.virtualization)['virtual-machines']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['virtual-machines'].post(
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

export function getGetVirtualizationVirtualMachinesIdIndexKey(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
) {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', params] as const
}

export function useGetVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationVirtualMachinesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.virtualization['virtual-machines'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetVirtualizationVirtualMachinesIdIndexKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.virtualization['virtual-machines'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutVirtualizationVirtualMachinesIdIndexKey() {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', 'PUT'] as const
}

export function usePutVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutVirtualizationVirtualMachinesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['put']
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
              ReturnType<(typeof client.virtualization)['virtual-machines']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['virtual-machines']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['virtual-machines'](params).put(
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

export function getDeleteVirtualizationVirtualMachinesIdIndexKey() {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', 'DELETE'] as const
}

export function useDeleteVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteVirtualizationVirtualMachinesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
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
              ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['virtual-machines']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['virtual-machines'](params).delete(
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

export function getPatchVirtualizationVirtualMachinesIdIndexKey() {
  return ['virtualization', '/virtualization/virtual-machines/{id}/', 'PATCH'] as const
}

export function usePatchVirtualizationVirtualMachinesIdIndex<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.virtualization)['virtual-machines']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchVirtualizationVirtualMachinesIdIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']>[0]
        options?: Parameters<
          ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']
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
              ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.virtualization)['virtual-machines']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.virtualization['virtual-machines'](params).patch(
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
