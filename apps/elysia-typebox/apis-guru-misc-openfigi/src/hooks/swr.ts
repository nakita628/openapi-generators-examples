import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getMappingKey() {
  return ['mapping'] as const
}

export function getPostMappingKey() {
  return ['mapping', '/mapping', 'POST'] as const
}

export function usePostMapping<
  TError = Exclude<Awaited<ReturnType<typeof client.mapping.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.mapping.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.mapping.post>[0]
      options?: Parameters<typeof client.mapping.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostMappingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.mapping.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.mapping.post>[0]
        options?: Parameters<typeof client.mapping.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.mapping.post>[0]
            options?: Parameters<typeof client.mapping.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.mapping.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetMappingValuesKeyKey(params: Parameters<typeof client.mapping.values>[0]) {
  return ['mapping', '/mapping/values/{key}', params] as const
}

export function useGetMappingValuesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mapping.values>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mapping.values>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMappingValuesKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mapping.values(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetMappingValuesKey<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.mapping.values>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.mapping.values>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetMappingValuesKeyKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.mapping.values>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.mapping.values(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
