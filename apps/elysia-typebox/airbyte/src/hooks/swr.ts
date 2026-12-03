import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getPublicKey() {
  return ['public'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostV1SourcesSourceIdSearchKey() {
  return ['v1', '/v1/sources/{sourceId}/search', 'POST'] as const
}

export function usePostV1SourcesSourceIdSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesSourceIdSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.sources>['search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources(params).search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsDestinationIdSearchKey() {
  return ['v1', '/v1/destinations/{destinationId}/search', 'POST'] as const
}

export function usePostV1DestinationsDestinationIdSearch<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['search']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsDestinationIdSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['search']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['search']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.destinations>['search']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.destinations>['search']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .destinations(params)
          .search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1SourcesSourceIdSearchStatusKey(
  params: Parameters<typeof client.v1.sources>[0],
) {
  return ['v1', '/v1/sources/{sourceId}/search-status', params] as const
}

export function useGetV1SourcesSourceIdSearchStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search-status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['search-status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesSourceIdSearchStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params)['search-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourcesSourceIdSearchStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search-status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['search-status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesSourceIdSearchStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params)['search-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1DestinationsDestinationIdSearchStatusKey(
  params: Parameters<typeof client.v1.destinations>[0],
) {
  return ['v1', '/v1/destinations/{destinationId}/search-status', params] as const
}

export function useGetV1DestinationsDestinationIdSearchStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search-status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.destinations>['search-status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DestinationsDestinationIdSearchStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .destinations(params)
          ['search-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DestinationsDestinationIdSearchStatus<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search-status']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.destinations>['search-status']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DestinationsDestinationIdSearchStatusKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['search-status']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .destinations(params)
          ['search-status'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1SourcesSourceIdEnablementKey(
  params: Parameters<typeof client.v1.sources>[0],
) {
  return ['v1', '/v1/sources/{sourceId}/enablement', params] as const
}

export function useGetV1SourcesSourceIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesSourceIdEnablementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1SourcesSourceIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1SourcesSourceIdEnablementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.sources(params).enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1SourcesSourceIdEnablementKey() {
  return ['v1', '/v1/sources/{sourceId}/enablement', 'PUT'] as const
}

export function usePutV1SourcesSourceIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['enablement']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1SourcesSourceIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['enablement']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.sources>['enablement']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .sources(params)
          .enablement.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesSourceIdEnablementKey() {
  return ['v1', '/v1/sources/{sourceId}/enablement', 'POST'] as const
}

export function usePostV1SourcesSourceIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['enablement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesSourceIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['enablement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.sources>['enablement']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .sources(params)
          .enablement.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1SourcesSourceIdEnablementKey() {
  return ['v1', '/v1/sources/{sourceId}/enablement', 'DELETE'] as const
}

export function useDeleteV1SourcesSourceIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1SourcesSourceIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['enablement']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['enablement']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .sources(params)
          .enablement.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1DestinationsDestinationIdEnablementKey(
  params: Parameters<typeof client.v1.destinations>[0],
) {
  return ['v1', '/v1/destinations/{destinationId}/enablement', params] as const
}

export function useGetV1DestinationsDestinationIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DestinationsDestinationIdEnablementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.destinations(params).enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1DestinationsDestinationIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1DestinationsDestinationIdEnablementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.destinations(params).enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1DestinationsDestinationIdEnablementKey() {
  return ['v1', '/v1/destinations/{destinationId}/enablement', 'PUT'] as const
}

export function usePutV1DestinationsDestinationIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1DestinationsDestinationIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .destinations(params)
          .enablement.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsDestinationIdEnablementKey() {
  return ['v1', '/v1/destinations/{destinationId}/enablement', 'POST'] as const
}

export function usePostV1DestinationsDestinationIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsDestinationIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .destinations(params)
          .enablement.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1DestinationsDestinationIdEnablementKey() {
  return ['v1', '/v1/destinations/{destinationId}/enablement', 'DELETE'] as const
}

export function useDeleteV1DestinationsDestinationIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1DestinationsDestinationIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['enablement']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.destinations>['enablement']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.destinations>['enablement']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .destinations(params)
          .enablement.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1ConnectionsConnectionIdEnablementKey(
  params: Parameters<typeof client.v1.connections>[0],
) {
  return ['v1', '/v1/connections/{connectionId}/enablement', params] as const
}

export function useGetV1ConnectionsConnectionIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectionsConnectionIdEnablementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connections(params).enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ConnectionsConnectionIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1ConnectionsConnectionIdEnablementKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.connections(params).enablement.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1ConnectionsConnectionIdEnablementKey() {
  return ['v1', '/v1/connections/{connectionId}/enablement', 'PUT'] as const
}

export function usePutV1ConnectionsConnectionIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections>['enablement']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1ConnectionsConnectionIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections>['enablement']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.connections>['enablement']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connections(params)
          .enablement.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsConnectionIdEnablementKey() {
  return ['v1', '/v1/connections/{connectionId}/enablement', 'POST'] as const
}

export function usePostV1ConnectionsConnectionIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections>['enablement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsConnectionIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections>['enablement']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.connections>['enablement']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connections(params)
          .enablement.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1ConnectionsConnectionIdEnablementKey() {
  return ['v1', '/v1/connections/{connectionId}/enablement', 'DELETE'] as const
}

export function useDeleteV1ConnectionsConnectionIdEnablement<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1ConnectionsConnectionIdEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['enablement']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.connections>['enablement']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.connections>['enablement']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connections(params)
          .enablement.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsResolveEnablementForSyncKey() {
  return ['v1', '/v1/connections/resolve_enablement_for_sync', 'POST'] as const
}

export function usePostV1ConnectionsResolveEnablementForSync<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.resolve_enablement_for_sync.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.resolve_enablement_for_sync.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.resolve_enablement_for_sync.post>[0]
      options?: Parameters<typeof client.v1.connections.resolve_enablement_for_sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsResolveEnablementForSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.resolve_enablement_for_sync.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.resolve_enablement_for_sync.post>[0]
        options?: Parameters<typeof client.v1.connections.resolve_enablement_for_sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.resolve_enablement_for_sync.post>[0]
            options?: Parameters<typeof client.v1.connections.resolve_enablement_for_sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.resolve_enablement_for_sync.post(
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

export function getPostV1ConnectionsConnectionIdBackfillKey() {
  return ['v1', '/v1/connections/{connectionId}/backfill', 'POST'] as const
}

export function usePostV1ConnectionsConnectionIdBackfill<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.connections>['backfill']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['backfill']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections>['backfill']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['backfill']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsConnectionIdBackfillKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.connections>['backfill']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.connections>['backfill']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.connections>['backfill']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.connections>['backfill']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.connections>['backfill']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .connections(params)
          .backfill.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesCreateKey() {
  return ['v1', '/v1/workspaces/create', 'POST'] as const
}

export function usePostV1WorkspacesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.create.post>[0]
      options?: Parameters<typeof client.v1.workspaces.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.create.post>[0]
        options?: Parameters<typeof client.v1.workspaces.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.create.post>[0]
            options?: Parameters<typeof client.v1.workspaces.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesCreateIfNotExistKey() {
  return ['v1', '/v1/workspaces/create_if_not_exist', 'POST'] as const
}

export function usePostV1WorkspacesCreateIfNotExist<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.create_if_not_exist.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.create_if_not_exist.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.create_if_not_exist.post>[0]
      options?: Parameters<typeof client.v1.workspaces.create_if_not_exist.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesCreateIfNotExistKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.create_if_not_exist.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.create_if_not_exist.post>[0]
        options?: Parameters<typeof client.v1.workspaces.create_if_not_exist.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.create_if_not_exist.post>[0]
            options?: Parameters<typeof client.v1.workspaces.create_if_not_exist.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.create_if_not_exist.post(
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

export function getPostV1WorkspacesDeleteKey() {
  return ['v1', '/v1/workspaces/delete', 'POST'] as const
}

export function usePostV1WorkspacesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.delete.post>[0]
      options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.delete.post>[0]
        options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.delete.post>[0]
            options?: Parameters<typeof client.v1.workspaces.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesListPaginatedKey() {
  return ['v1', '/v1/workspaces/list_paginated', 'POST'] as const
}

export function usePostV1WorkspacesListPaginated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.list_paginated.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.list_paginated.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.list_paginated.post>[0]
      options?: Parameters<typeof client.v1.workspaces.list_paginated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesListPaginatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.list_paginated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.list_paginated.post>[0]
        options?: Parameters<typeof client.v1.workspaces.list_paginated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.list_paginated.post>[0]
            options?: Parameters<typeof client.v1.workspaces.list_paginated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.list_paginated.post(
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

export function getPostV1WorkspacesListByOrganizationIdKey() {
  return ['v1', '/v1/workspaces/list_by_organization_id', 'POST'] as const
}

export function usePostV1WorkspacesListByOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.list_by_organization_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.list_by_organization_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.list_by_organization_id.post>[0]
      options?: Parameters<typeof client.v1.workspaces.list_by_organization_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesListByOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.list_by_organization_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.list_by_organization_id.post>[0]
        options?: Parameters<typeof client.v1.workspaces.list_by_organization_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.list_by_organization_id.post>[0]
            options?: Parameters<typeof client.v1.workspaces.list_by_organization_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.list_by_organization_id.post(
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

export function getPostV1WorkspacesListByUserIdKey() {
  return ['v1', '/v1/workspaces/list_by_user_id', 'POST'] as const
}

export function usePostV1WorkspacesListByUserId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.list_by_user_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.list_by_user_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.list_by_user_id.post>[0]
      options?: Parameters<typeof client.v1.workspaces.list_by_user_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesListByUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.list_by_user_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.list_by_user_id.post>[0]
        options?: Parameters<typeof client.v1.workspaces.list_by_user_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.list_by_user_id.post>[0]
            options?: Parameters<typeof client.v1.workspaces.list_by_user_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.list_by_user_id.post(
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

export function getPostV1WorkspacesGetAvailableDbtJobsKey() {
  return ['v1', '/v1/workspaces/get_available_dbt_jobs', 'POST'] as const
}

export function usePostV1WorkspacesGetAvailableDbtJobs<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_available_dbt_jobs.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_available_dbt_jobs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_available_dbt_jobs.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_available_dbt_jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetAvailableDbtJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_available_dbt_jobs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_available_dbt_jobs.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_available_dbt_jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_available_dbt_jobs.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_available_dbt_jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_available_dbt_jobs.post(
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

export function getPostV1WorkspacesGetKey() {
  return ['v1', '/v1/workspaces/get', 'POST'] as const
}

export function usePostV1WorkspacesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.workspaces.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesGetBySlugKey() {
  return ['v1', '/v1/workspaces/get_by_slug', 'POST'] as const
}

export function usePostV1WorkspacesGetBySlug<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetBySlugKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_by_slug.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_by_slug.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_by_slug.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_by_slug.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesGetByConnectionIdKey() {
  return ['v1', '/v1/workspaces/get_by_connection_id', 'POST'] as const
}

export function usePostV1WorkspacesGetByConnectionId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetByConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_by_connection_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_by_connection_id.post(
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

export function getPostV1WorkspacesGetByConnectionIdWithTombstoneKey() {
  return ['v1', '/v1/workspaces/get_by_connection_id_with_tombstone', 'POST'] as const
}

export function usePostV1WorkspacesGetByConnectionIdWithTombstone<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetByConnectionIdWithTombstoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post>[0]
        options?: Parameters<
          typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post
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
              typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post
            >[0]
            options?: Parameters<
              typeof client.v1.workspaces.get_by_connection_id_with_tombstone.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_by_connection_id_with_tombstone.post(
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

export function getPostV1WorkspacesGetOrganizationInfoKey() {
  return ['v1', '/v1/workspaces/get_organization_info', 'POST'] as const
}

export function usePostV1WorkspacesGetOrganizationInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_organization_info.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_organization_info.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_organization_info.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_organization_info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetOrganizationInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_organization_info.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_organization_info.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_organization_info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_organization_info.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_organization_info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_organization_info.post(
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

export function getPostV1WorkspacesUpdateKey() {
  return ['v1', '/v1/workspaces/update', 'POST'] as const
}

export function usePostV1WorkspacesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.workspaces.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.update.post>[0]
      options?: Parameters<typeof client.v1.workspaces.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.update.post>[0]
        options?: Parameters<typeof client.v1.workspaces.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.update.post>[0]
            options?: Parameters<typeof client.v1.workspaces.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesUpdateNameKey() {
  return ['v1', '/v1/workspaces/update_name', 'POST'] as const
}

export function usePostV1WorkspacesUpdateName<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
      options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesUpdateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.update_name.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
        options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.update_name.post>[0]
            options?: Parameters<typeof client.v1.workspaces.update_name.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.update_name.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesUpdateOrganizationKey() {
  return ['v1', '/v1/workspaces/update_organization', 'POST'] as const
}

export function usePostV1WorkspacesUpdateOrganization<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.update_organization.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.update_organization.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.update_organization.post>[0]
      options?: Parameters<typeof client.v1.workspaces.update_organization.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesUpdateOrganizationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.update_organization.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.update_organization.post>[0]
        options?: Parameters<typeof client.v1.workspaces.update_organization.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.update_organization.post>[0]
            options?: Parameters<typeof client.v1.workspaces.update_organization.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.update_organization.post(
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

export function getPostV1WorkspacesGetUsageKey() {
  return ['v1', '/v1/workspaces/get_usage', 'POST'] as const
}

export function usePostV1WorkspacesGetUsage<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workspaces.get_usage.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_usage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_usage.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_usage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_usage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_usage.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_usage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_usage.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_usage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_usage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkspacesGetDataWorkerAvailabilityKey() {
  return ['v1', '/v1/workspaces/get_data_worker_availability', 'POST'] as const
}

export function usePostV1WorkspacesGetDataWorkerAvailability<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.get_data_worker_availability.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.get_data_worker_availability.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.get_data_worker_availability.post>[0]
      options?: Parameters<typeof client.v1.workspaces.get_data_worker_availability.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesGetDataWorkerAvailabilityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.get_data_worker_availability.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.get_data_worker_availability.post>[0]
        options?: Parameters<typeof client.v1.workspaces.get_data_worker_availability.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.get_data_worker_availability.post>[0]
            options?: Parameters<typeof client.v1.workspaces.get_data_worker_availability.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.get_data_worker_availability.post(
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

export function getPostV1WorkspacesTagFeedbackStatusAsDoneKey() {
  return ['v1', '/v1/workspaces/tag_feedback_status_as_done', 'POST'] as const
}

export function usePostV1WorkspacesTagFeedbackStatusAsDone<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
      options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkspacesTagFeedbackStatusAsDoneKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workspaces.tag_feedback_status_as_done.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
        options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[0]
            options?: Parameters<typeof client.v1.workspaces.tag_feedback_status_as_done.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workspaces.tag_feedback_status_as_done.post(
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

export function getPostV1NotificationsTryKey() {
  return ['v1', '/v1/notifications/try', 'POST'] as const
}

export function usePostV1NotificationsTry<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.notifications.try.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.notifications.try.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.notifications.try.post>[0]
      options?: Parameters<typeof client.v1.notifications.try.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsTryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.notifications.try.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.notifications.try.post>[0]
        options?: Parameters<typeof client.v1.notifications.try.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.notifications.try.post>[0]
            options?: Parameters<typeof client.v1.notifications.try.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications.try.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1NotificationsTryWebhookKey() {
  return ['v1', '/v1/notifications/try_webhook', 'POST'] as const
}

export function usePostV1NotificationsTryWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.notifications.try_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.notifications.try_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.notifications.try_webhook.post>[0]
      options?: Parameters<typeof client.v1.notifications.try_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1NotificationsTryWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.notifications.try_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.notifications.try_webhook.post>[0]
        options?: Parameters<typeof client.v1.notifications.try_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.notifications.try_webhook.post>[0]
            options?: Parameters<typeof client.v1.notifications.try_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.notifications.try_webhook.post(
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

export function getPostV1SourceDefinitionsUpdateKey() {
  return ['v1', '/v1/source_definitions/update', 'POST'] as const
}

export function usePostV1SourceDefinitionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.update.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.update.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.update.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.update.post(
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

export function getPostV1SourceDefinitionsListKey() {
  return ['v1', '/v1/source_definitions/list', 'POST'] as const
}

export function usePostV1SourceDefinitionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.source_definitions.list.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourceDefinitionsListLatestKey() {
  return ['v1', '/v1/source_definitions/list_latest', 'POST'] as const
}

export function usePostV1SourceDefinitionsListLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list_latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.source_definitions.list_latest.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_latest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list_latest.post(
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

export function getPostV1SourceDefinitionsGetKey() {
  return ['v1', '/v1/source_definitions/get', 'POST'] as const
}

export function usePostV1SourceDefinitionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.get.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.get.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.get.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourceDefinitionsDeleteKey() {
  return ['v1', '/v1/source_definitions/delete', 'POST'] as const
}

export function usePostV1SourceDefinitionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.delete.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.delete.post(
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

export function getPostV1SourceDefinitionsListPrivateKey() {
  return ['v1', '/v1/source_definitions/list_private', 'POST'] as const
}

export function usePostV1SourceDefinitionsListPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListPrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list_private.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.list_private.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_private.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list_private.post(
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

export function getPostV1SourceDefinitionsListForWorkspaceKey() {
  return ['v1', '/v1/source_definitions/list_for_workspace', 'POST'] as const
}

export function usePostV1SourceDefinitionsListForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.list_for_workspace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.list_for_workspace.post(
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

export function getPostV1SourceDefinitionsListEnterpriseSourceStubsKey() {
  return ['v1', '/v1/source_definitions/list_enterprise_source_stubs', 'POST'] as const
}

export function usePostV1SourceDefinitionsListEnterpriseSourceStubs<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.source_definitions.list_enterprise_source_stubs.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.list_enterprise_source_stubs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.source_definitions.list_enterprise_source_stubs.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.list_enterprise_source_stubs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListEnterpriseSourceStubsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.list_enterprise_source_stubs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.source_definitions.list_enterprise_source_stubs.post>[0]
        options?: Parameters<
          typeof client.v1.source_definitions.list_enterprise_source_stubs.post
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
              typeof client.v1.source_definitions.list_enterprise_source_stubs.post
            >[0]
            options?: Parameters<
              typeof client.v1.source_definitions.list_enterprise_source_stubs.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.source_definitions.list_enterprise_source_stubs.post(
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

export function getPostV1SourceDefinitionsListEnterpriseStubsForWorkspaceKey() {
  return ['v1', '/v1/source_definitions/list_enterprise_stubs_for_workspace', 'POST'] as const
}

export function usePostV1SourceDefinitionsListEnterpriseStubsForWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post
      >[0]
      options?: Parameters<
        typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsListEnterpriseStubsForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post
        >[0]
        options?: Parameters<
          typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post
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
              typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post
            >[0]
            options?: Parameters<
              typeof client.v1.source_definitions.list_enterprise_stubs_for_workspace.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.source_definitions.list_enterprise_stubs_for_workspace.post(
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

export function getPostV1SourceDefinitionsCreateCustomKey() {
  return ['v1', '/v1/source_definitions/create_custom', 'POST'] as const
}

export function usePostV1SourceDefinitionsCreateCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsCreateCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.create_custom.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.create_custom.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.create_custom.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.create_custom.post(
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

export function getPostV1SourceDefinitionsGetForWorkspaceKey() {
  return ['v1', '/v1/source_definitions/get_for_workspace', 'POST'] as const
}

export function usePostV1SourceDefinitionsGetForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsGetForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.get_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.get_for_workspace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.get_for_workspace.post(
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

export function getPostV1SourceDefinitionsGetForScopeKey() {
  return ['v1', '/v1/source_definitions/get_for_scope', 'POST'] as const
}

export function usePostV1SourceDefinitionsGetForScope<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.get_for_scope.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.get_for_scope.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.get_for_scope.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.get_for_scope.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsGetForScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.get_for_scope.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.get_for_scope.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.get_for_scope.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.get_for_scope.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.get_for_scope.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.get_for_scope.post(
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

export function getPostV1SourceDefinitionsGrantDefinitionKey() {
  return ['v1', '/v1/source_definitions/grant_definition', 'POST'] as const
}

export function usePostV1SourceDefinitionsGrantDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsGrantDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.grant_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.grant_definition.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.grant_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.grant_definition.post(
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

export function getPostV1SourceDefinitionsRevokeDefinitionKey() {
  return ['v1', '/v1/source_definitions/revoke_definition', 'POST'] as const
}

export function usePostV1SourceDefinitionsRevokeDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
      options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionsRevokeDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definitions.revoke_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
        options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[0]
            options?: Parameters<typeof client.v1.source_definitions.revoke_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definitions.revoke_definition.post(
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

export function getPostV1ActorDefinitionVersionsGetForSourceKey() {
  return ['v1', '/v1/actor_definition_versions/get_for_source', 'POST'] as const
}

export function usePostV1ActorDefinitionVersionsGetForSource<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_for_source.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_for_source.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definition_versions.get_for_source.post>[0]
      options?: Parameters<typeof client.v1.actor_definition_versions.get_for_source.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionVersionsGetForSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_for_source.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definition_versions.get_for_source.post>[0]
        options?: Parameters<typeof client.v1.actor_definition_versions.get_for_source.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definition_versions.get_for_source.post>[0]
            options?: Parameters<typeof client.v1.actor_definition_versions.get_for_source.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definition_versions.get_for_source.post(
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

export function getPostV1SourceDefinitionSpecificationsGetKey() {
  return ['v1', '/v1/source_definition_specifications/get', 'POST'] as const
}

export function usePostV1SourceDefinitionSpecificationsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
      options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionSpecificationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definition_specifications.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
        options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_definition_specifications.get.post>[0]
            options?: Parameters<typeof client.v1.source_definition_specifications.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_definition_specifications.get.post(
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

export function getPostV1SourceDefinitionSpecificationsGetForSourceKey() {
  return ['v1', '/v1/source_definition_specifications/get_for_source', 'POST'] as const
}

export function usePostV1SourceDefinitionSpecificationsGetForSource<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.source_definition_specifications.get_for_source.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_definition_specifications.get_for_source.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_definition_specifications.get_for_source.post>[0]
      options?: Parameters<typeof client.v1.source_definition_specifications.get_for_source.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceDefinitionSpecificationsGetForSourceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_definition_specifications.get_for_source.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_definition_specifications.get_for_source.post>[0]
        options?: Parameters<
          typeof client.v1.source_definition_specifications.get_for_source.post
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
              typeof client.v1.source_definition_specifications.get_for_source.post
            >[0]
            options?: Parameters<
              typeof client.v1.source_definition_specifications.get_for_source.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.source_definition_specifications.get_for_source.post(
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

export function getPostV1ActorDefinitionVersionsResolveKey() {
  return ['v1', '/v1/actor_definition_versions/resolve', 'POST'] as const
}

export function usePostV1ActorDefinitionVersionsResolve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.actor_definition_versions.resolve.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definition_versions.resolve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definition_versions.resolve.post>[0]
      options?: Parameters<typeof client.v1.actor_definition_versions.resolve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionVersionsResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definition_versions.resolve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definition_versions.resolve.post>[0]
        options?: Parameters<typeof client.v1.actor_definition_versions.resolve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definition_versions.resolve.post>[0]
            options?: Parameters<typeof client.v1.actor_definition_versions.resolve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definition_versions.resolve.post(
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

export function getPostV1ActorDefinitionVersionsGetDefaultKey() {
  return ['v1', '/v1/actor_definition_versions/get_default', 'POST'] as const
}

export function usePostV1ActorDefinitionVersionsGetDefault<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_default.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_default.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definition_versions.get_default.post>[0]
      options?: Parameters<typeof client.v1.actor_definition_versions.get_default.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionVersionsGetDefaultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_default.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definition_versions.get_default.post>[0]
        options?: Parameters<typeof client.v1.actor_definition_versions.get_default.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definition_versions.get_default.post>[0]
            options?: Parameters<typeof client.v1.actor_definition_versions.get_default.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definition_versions.get_default.post(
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

export function getPostV1ActorDefinitionsCreateKey() {
  return ['v1', '/v1/actor_definitions/create', 'POST'] as const
}

export function usePostV1ActorDefinitionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.actor_definitions.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definitions.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definitions.create.post>[0]
      options?: Parameters<typeof client.v1.actor_definitions.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definitions.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definitions.create.post>[0]
        options?: Parameters<typeof client.v1.actor_definitions.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definitions.create.post>[0]
            options?: Parameters<typeof client.v1.actor_definitions.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definitions.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ActorDefinitionsUpdateKey() {
  return ['v1', '/v1/actor_definitions/update', 'POST'] as const
}

export function usePostV1ActorDefinitionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.actor_definitions.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definitions.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definitions.update.post>[0]
      options?: Parameters<typeof client.v1.actor_definitions.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definitions.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definitions.update.post>[0]
        options?: Parameters<typeof client.v1.actor_definitions.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definitions.update.post>[0]
            options?: Parameters<typeof client.v1.actor_definitions.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definitions.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ActorDefinitionsFinishKey() {
  return ['v1', '/v1/actor_definitions/finish', 'POST'] as const
}

export function usePostV1ActorDefinitionsFinish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.actor_definitions.finish.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definitions.finish.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definitions.finish.post>[0]
      options?: Parameters<typeof client.v1.actor_definitions.finish.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionsFinishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definitions.finish.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definitions.finish.post>[0]
        options?: Parameters<typeof client.v1.actor_definitions.finish.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definitions.finish.post>[0]
            options?: Parameters<typeof client.v1.actor_definitions.finish.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definitions.finish.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ActorDefinitionsResultKey() {
  return ['v1', '/v1/actor_definitions/result', 'POST'] as const
}

export function usePostV1ActorDefinitionsResult<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.actor_definitions.result.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definitions.result.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definitions.result.post>[0]
      options?: Parameters<typeof client.v1.actor_definitions.result.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionsResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definitions.result.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definitions.result.post>[0]
        options?: Parameters<typeof client.v1.actor_definitions.result.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definitions.result.post>[0]
            options?: Parameters<typeof client.v1.actor_definitions.result.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definitions.result.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DeclarativeSourceDefinitionsCreateManifestKey() {
  return ['v1', '/v1/declarative_source_definitions/create_manifest', 'POST'] as const
}

export function usePostV1DeclarativeSourceDefinitionsCreateManifest<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.declarative_source_definitions.create_manifest.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.declarative_source_definitions.create_manifest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.declarative_source_definitions.create_manifest.post>[0]
      options?: Parameters<typeof client.v1.declarative_source_definitions.create_manifest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeclarativeSourceDefinitionsCreateManifestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.declarative_source_definitions.create_manifest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.declarative_source_definitions.create_manifest.post>[0]
        options?: Parameters<
          typeof client.v1.declarative_source_definitions.create_manifest.post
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
              typeof client.v1.declarative_source_definitions.create_manifest.post
            >[0]
            options?: Parameters<
              typeof client.v1.declarative_source_definitions.create_manifest.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.declarative_source_definitions.create_manifest.post(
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

export function getPostV1DeclarativeSourceDefinitionsUpdateActiveManifestKey() {
  return ['v1', '/v1/declarative_source_definitions/update_active_manifest', 'POST'] as const
}

export function usePostV1DeclarativeSourceDefinitionsUpdateActiveManifest<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.declarative_source_definitions.update_active_manifest.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v1.declarative_source_definitions.update_active_manifest.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.v1.declarative_source_definitions.update_active_manifest.post
      >[0]
      options?: Parameters<
        typeof client.v1.declarative_source_definitions.update_active_manifest.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeclarativeSourceDefinitionsUpdateActiveManifestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v1.declarative_source_definitions.update_active_manifest.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v1.declarative_source_definitions.update_active_manifest.post
        >[0]
        options?: Parameters<
          typeof client.v1.declarative_source_definitions.update_active_manifest.post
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
              typeof client.v1.declarative_source_definitions.update_active_manifest.post
            >[0]
            options?: Parameters<
              typeof client.v1.declarative_source_definitions.update_active_manifest.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.declarative_source_definitions.update_active_manifest.post(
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

export function getPostV1DeclarativeSourceDefinitionsListManifestsKey() {
  return ['v1', '/v1/declarative_source_definitions/list_manifests', 'POST'] as const
}

export function usePostV1DeclarativeSourceDefinitionsListManifests<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.declarative_source_definitions.list_manifests.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.declarative_source_definitions.list_manifests.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.declarative_source_definitions.list_manifests.post>[0]
      options?: Parameters<typeof client.v1.declarative_source_definitions.list_manifests.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeclarativeSourceDefinitionsListManifestsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.declarative_source_definitions.list_manifests.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.declarative_source_definitions.list_manifests.post>[0]
        options?: Parameters<typeof client.v1.declarative_source_definitions.list_manifests.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.declarative_source_definitions.list_manifests.post>[0]
            options?: Parameters<
              typeof client.v1.declarative_source_definitions.list_manifests.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.declarative_source_definitions.list_manifests.post(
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

export function getPostV1ConnectorBuilderProjectsCreateKey() {
  return ['v1', '/v1/connector_builder_projects/create', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.create.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.create.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.create.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.create.post(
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

export function getPostV1ConnectorBuilderProjectsPublishKey() {
  return ['v1', '/v1/connector_builder_projects/publish', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsPublish<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.publish.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.publish.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.publish.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.publish.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsPublishKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.publish.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.publish.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.publish.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.publish.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.publish.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.publish.post(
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

export function getPostV1ConnectorBuilderProjectsGetBaseImageKey() {
  return ['v1', '/v1/connector_builder_projects/get_base_image', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsGetBaseImage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_base_image.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_base_image.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.get_base_image.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.get_base_image.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsGetBaseImageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_base_image.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.get_base_image.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.get_base_image.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.get_base_image.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.get_base_image.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.get_base_image.post(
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

export function getPostV1ConnectorBuilderProjectsUpdateKey() {
  return ['v1', '/v1/connector_builder_projects/update', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.update.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.update.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.update.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.update.post(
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

export function getPostV1ConnectorBuilderProjectsDeleteKey() {
  return ['v1', '/v1/connector_builder_projects/delete', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.delete.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.delete.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.delete.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.delete.post(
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

export function getPostV1ConnectorBuilderProjectsListKey() {
  return ['v1', '/v1/connector_builder_projects/list', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.list.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.list.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.list.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.list.post(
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

export function getPostV1ConnectorBuilderProjectsGetWithManifestKey() {
  return ['v1', '/v1/connector_builder_projects/get_with_manifest', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsGetWithManifest<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.connector_builder_projects.get_with_manifest.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_with_manifest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.get_with_manifest.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.get_with_manifest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsGetWithManifestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_with_manifest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.get_with_manifest.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.get_with_manifest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.get_with_manifest.post>[0]
            options?: Parameters<
              typeof client.v1.connector_builder_projects.get_with_manifest.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.get_with_manifest.post(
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

export function getPostV1ConnectorBuilderProjectsGetForDefinitionIdKey() {
  return ['v1', '/v1/connector_builder_projects/get_for_definition_id', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsGetForDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.connector_builder_projects.get_for_definition_id.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_for_definition_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.get_for_definition_id.post>[0]
      options?: Parameters<
        typeof client.v1.connector_builder_projects.get_for_definition_id.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsGetForDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_for_definition_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.get_for_definition_id.post>[0]
        options?: Parameters<
          typeof client.v1.connector_builder_projects.get_for_definition_id.post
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
              typeof client.v1.connector_builder_projects.get_for_definition_id.post
            >[0]
            options?: Parameters<
              typeof client.v1.connector_builder_projects.get_for_definition_id.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.connector_builder_projects.get_for_definition_id.post(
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

export function getPostV1ConnectorBuilderProjectsUpdateTestingValuesKey() {
  return ['v1', '/v1/connector_builder_projects/update_testing_values', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsUpdateTestingValues<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.connector_builder_projects.update_testing_values.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.update_testing_values.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.update_testing_values.post>[0]
      options?: Parameters<
        typeof client.v1.connector_builder_projects.update_testing_values.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsUpdateTestingValuesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.update_testing_values.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.update_testing_values.post>[0]
        options?: Parameters<
          typeof client.v1.connector_builder_projects.update_testing_values.post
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
              typeof client.v1.connector_builder_projects.update_testing_values.post
            >[0]
            options?: Parameters<
              typeof client.v1.connector_builder_projects.update_testing_values.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.connector_builder_projects.update_testing_values.post(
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

export function getPostV1ConnectorBuilderProjectsReadStreamKey() {
  return ['v1', '/v1/connector_builder_projects/read_stream', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsReadStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.read_stream.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.read_stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.read_stream.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.read_stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsReadStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.read_stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.read_stream.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.read_stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.read_stream.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.read_stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.read_stream.post(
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

export function getPostV1ConnectorBuilderProjectsFullResolveKey() {
  return ['v1', '/v1/connector_builder_projects/full_resolve', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsFullResolve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.full_resolve.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.full_resolve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.full_resolve.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.full_resolve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsFullResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.full_resolve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.full_resolve.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.full_resolve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.full_resolve.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.full_resolve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.full_resolve.post(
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

export function getPostV1ConnectorBuilderProjectsResolveKey() {
  return ['v1', '/v1/connector_builder_projects/resolve', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsResolve<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.resolve.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.resolve.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.resolve.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.resolve.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsResolveKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.resolve.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.resolve.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.resolve.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.resolve.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.resolve.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.resolve.post(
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

export function getPostV1ConnectorBuilderProjectsCapabilitiesKey() {
  return ['v1', '/v1/connector_builder_projects/capabilities', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsCapabilities<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.capabilities.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.capabilities.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.capabilities.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.capabilities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsCapabilitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.capabilities.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.capabilities.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.capabilities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.capabilities.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.capabilities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.capabilities.post(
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

export function getPostV1ConnectorBuilderProjectsForkKey() {
  return ['v1', '/v1/connector_builder_projects/fork', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsFork<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.fork.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.fork.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.fork.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.fork.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsForkKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.fork.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.fork.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.fork.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.fork.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.fork.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.fork.post(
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

export function getPostV1ConnectorBuilderProjectsContributeCheckKey() {
  return ['v1', '/v1/connector_builder_projects/contribute/check', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsContributeCheck<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.contribute.check.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.contribute.check.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.contribute.check.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.contribute.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsContributeCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.contribute.check.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.contribute.check.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.contribute.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.contribute.check.post>[0]
            options?: Parameters<
              typeof client.v1.connector_builder_projects.contribute.check.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.contribute.check.post(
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

export function getPostV1ConnectorBuilderProjectsContributeGenerateKey() {
  return ['v1', '/v1/connector_builder_projects/contribute/generate', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsContributeGenerate<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.connector_builder_projects.contribute.generate.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.contribute.generate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.contribute.generate.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.contribute.generate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsContributeGenerateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.contribute.generate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.contribute.generate.post>[0]
        options?: Parameters<
          typeof client.v1.connector_builder_projects.contribute.generate.post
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
              typeof client.v1.connector_builder_projects.contribute.generate.post
            >[0]
            options?: Parameters<
              typeof client.v1.connector_builder_projects.contribute.generate.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.contribute.generate.post(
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

export function getPostV1ConnectorBuilderAssistProcessKey() {
  return ['v1', '/v1/connector_builder_assist/process', 'POST'] as const
}

export function usePostV1ConnectorBuilderAssistProcess<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_assist.process.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_assist.process.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_assist.process.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_assist.process.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderAssistProcessKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_assist.process.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_assist.process.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_assist.process.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_assist.process.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_assist.process.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_assist.process.post(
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

export function getPostV1ConnectorBuilderAssistWarmKey() {
  return ['v1', '/v1/connector_builder_assist/warm', 'POST'] as const
}

export function usePostV1ConnectorBuilderAssistWarm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_assist.warm.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_assist.warm.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_assist.warm.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_assist.warm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderAssistWarmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_assist.warm.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_assist.warm.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_assist.warm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_assist.warm.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_assist.warm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_assist.warm.post(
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

export function getPostV1ConnectorDocumentationGetKey() {
  return ['v1', '/v1/connector_documentation/get', 'POST'] as const
}

export function usePostV1ConnectorDocumentationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_documentation.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_documentation.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_documentation.get.post>[0]
      options?: Parameters<typeof client.v1.connector_documentation.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorDocumentationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_documentation.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_documentation.get.post>[0]
        options?: Parameters<typeof client.v1.connector_documentation.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_documentation.get.post>[0]
            options?: Parameters<typeof client.v1.connector_documentation.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_documentation.get.post(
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

export function getPostV1SourcesCreateKey() {
  return ['v1', '/v1/sources/create', 'POST'] as const
}

export function usePostV1SourcesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.create.post>[0]
      options?: Parameters<typeof client.v1.sources.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.create.post>[0]
        options?: Parameters<typeof client.v1.sources.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.create.post>[0]
            options?: Parameters<typeof client.v1.sources.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesUpdateKey() {
  return ['v1', '/v1/sources/update', 'POST'] as const
}

export function usePostV1SourcesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.update.post>[0]
      options?: Parameters<typeof client.v1.sources.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.update.post>[0]
        options?: Parameters<typeof client.v1.sources.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.update.post>[0]
            options?: Parameters<typeof client.v1.sources.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesPartialUpdateKey() {
  return ['v1', '/v1/sources/partial_update', 'POST'] as const
}

export function usePostV1SourcesPartialUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.partial_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.partial_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.partial_update.post>[0]
      options?: Parameters<typeof client.v1.sources.partial_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesPartialUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.partial_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.partial_update.post>[0]
        options?: Parameters<typeof client.v1.sources.partial_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.partial_update.post>[0]
            options?: Parameters<typeof client.v1.sources.partial_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.partial_update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesUpgradeVersionKey() {
  return ['v1', '/v1/sources/upgrade_version', 'POST'] as const
}

export function usePostV1SourcesUpgradeVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.upgrade_version.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.upgrade_version.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.upgrade_version.post>[0]
      options?: Parameters<typeof client.v1.sources.upgrade_version.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesUpgradeVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.upgrade_version.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.upgrade_version.post>[0]
        options?: Parameters<typeof client.v1.sources.upgrade_version.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.upgrade_version.post>[0]
            options?: Parameters<typeof client.v1.sources.upgrade_version.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.upgrade_version.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesListKey() {
  return ['v1', '/v1/sources/list', 'POST'] as const
}

export function usePostV1SourcesList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.list.post>[0]
      options?: Parameters<typeof client.v1.sources.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.list.post>[0]
        options?: Parameters<typeof client.v1.sources.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.list.post>[0]
            options?: Parameters<typeof client.v1.sources.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesListPaginatedKey() {
  return ['v1', '/v1/sources/list_paginated', 'POST'] as const
}

export function usePostV1SourcesListPaginated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.list_paginated.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.list_paginated.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.list_paginated.post>[0]
      options?: Parameters<typeof client.v1.sources.list_paginated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesListPaginatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.list_paginated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.list_paginated.post>[0]
        options?: Parameters<typeof client.v1.sources.list_paginated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.list_paginated.post>[0]
            options?: Parameters<typeof client.v1.sources.list_paginated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.list_paginated.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesGetKey() {
  return ['v1', '/v1/sources/get', 'POST'] as const
}

export function usePostV1SourcesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.get.post>[0]
      options?: Parameters<typeof client.v1.sources.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.get.post>[0]
        options?: Parameters<typeof client.v1.sources.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.get.post>[0]
            options?: Parameters<typeof client.v1.sources.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesGetWithMetadataKey() {
  return ['v1', '/v1/sources/get_with_metadata', 'POST'] as const
}

export function usePostV1SourcesGetWithMetadata<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.get_with_metadata.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.get_with_metadata.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.get_with_metadata.post>[0]
      options?: Parameters<typeof client.v1.sources.get_with_metadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesGetWithMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.get_with_metadata.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.get_with_metadata.post>[0]
        options?: Parameters<typeof client.v1.sources.get_with_metadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.get_with_metadata.post>[0]
            options?: Parameters<typeof client.v1.sources.get_with_metadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.get_with_metadata.post(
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

export function getPostV1SourcesMostRecentSourceActorCatalogKey() {
  return ['v1', '/v1/sources/most_recent_source_actor_catalog', 'POST'] as const
}

export function usePostV1SourcesMostRecentSourceActorCatalog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
      options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesMostRecentSourceActorCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.most_recent_source_actor_catalog.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
        options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[0]
            options?: Parameters<typeof client.v1.sources.most_recent_source_actor_catalog.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.most_recent_source_actor_catalog.post(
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

export function getPostV1SourcesSearchKey() {
  return ['v1', '/v1/sources/search', 'POST'] as const
}

export function usePostV1SourcesSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.search.post>[0]
      options?: Parameters<typeof client.v1.sources.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.search.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.search.post>[0]
        options?: Parameters<typeof client.v1.sources.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.search.post>[0]
            options?: Parameters<typeof client.v1.sources.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesDeleteKey() {
  return ['v1', '/v1/sources/delete', 'POST'] as const
}

export function usePostV1SourcesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sources.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sources.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.delete.post>[0]
      options?: Parameters<typeof client.v1.sources.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sources.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.delete.post>[0]
        options?: Parameters<typeof client.v1.sources.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.delete.post>[0]
            options?: Parameters<typeof client.v1.sources.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1WorkspacesWorkspaceIdSkillsDocsKey(
  params: Parameters<typeof client.v1.workspaces>[0],
  options: Parameters<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/workspaces/{workspaceId}/skills/docs', params, keyArgs] as const
}

export function useGetV1WorkspacesWorkspaceIdSkillsDocs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdSkillsDocsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).skills.docs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WorkspacesWorkspaceIdSkillsDocs<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.workspaces>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1WorkspacesWorkspaceIdSkillsDocsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.workspaces>['skills']['docs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.workspaces(params).skills.docs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1DestinationsDestinationIdExecuteKey() {
  return ['v1', '/v1/destinations/{destinationId}/execute', 'POST'] as const
}

export function usePostV1DestinationsDestinationIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['execute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['execute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsDestinationIdExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.destinations>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.destinations>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.destinations>['execute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.destinations>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.destinations>['execute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .destinations(params)
          .execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesSourceIdExecuteKey() {
  return ['v1', '/v1/sources/{sourceId}/execute', 'POST'] as const
}

export function usePostV1SourcesSourceIdExecute<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.sources>['execute']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['execute']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesSourceIdExecuteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.sources>['execute']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.sources>['execute']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.sources>['execute']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.sources>['execute']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.sources>['execute']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources(params).execute.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesCheckConnectionKey() {
  return ['v1', '/v1/sources/check_connection', 'POST'] as const
}

export function usePostV1SourcesCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.check_connection.post>[0]
      options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.check_connection.post>[0]
        options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.check_connection.post>[0]
            options?: Parameters<typeof client.v1.sources.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.check_connection.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesCheckConnectionForUpdateKey() {
  return ['v1', '/v1/sources/check_connection_for_update', 'POST'] as const
}

export function usePostV1SourcesCheckConnectionForUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
      options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesCheckConnectionForUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.check_connection_for_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
        options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.check_connection_for_update.post>[0]
            options?: Parameters<typeof client.v1.sources.check_connection_for_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.check_connection_for_update.post(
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

export function getPostV1SourcesDiscoverSchemaKey() {
  return ['v1', '/v1/sources/discover_schema', 'POST'] as const
}

export function usePostV1SourcesDiscoverSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
      options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesDiscoverSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.discover_schema.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
        options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.discover_schema.post>[0]
            options?: Parameters<typeof client.v1.sources.discover_schema.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.discover_schema.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourcesApplySchemaChangesKey() {
  return ['v1', '/v1/sources/apply_schema_changes', 'POST'] as const
}

export function usePostV1SourcesApplySchemaChanges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.apply_schema_changes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.apply_schema_changes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.apply_schema_changes.post>[0]
      options?: Parameters<typeof client.v1.sources.apply_schema_changes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesApplySchemaChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.apply_schema_changes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.apply_schema_changes.post>[0]
        options?: Parameters<typeof client.v1.sources.apply_schema_changes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.apply_schema_changes.post>[0]
            options?: Parameters<typeof client.v1.sources.apply_schema_changes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.apply_schema_changes.post(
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

export function getPostV1SourcesWriteDiscoverCatalogResultKey() {
  return ['v1', '/v1/sources/write_discover_catalog_result', 'POST'] as const
}

export function usePostV1SourcesWriteDiscoverCatalogResult<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
      options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourcesWriteDiscoverCatalogResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sources.write_discover_catalog_result.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
        options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[0]
            options?: Parameters<typeof client.v1.sources.write_discover_catalog_result.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sources.write_discover_catalog_result.post(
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

export function getPostV1DestinationsWriteDiscoverCatalogResultKey() {
  return ['v1', '/v1/destinations/write_discover_catalog_result', 'POST'] as const
}

export function usePostV1DestinationsWriteDiscoverCatalogResult<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.write_discover_catalog_result.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.write_discover_catalog_result.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.write_discover_catalog_result.post>[0]
      options?: Parameters<typeof client.v1.destinations.write_discover_catalog_result.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsWriteDiscoverCatalogResultKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.write_discover_catalog_result.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.write_discover_catalog_result.post>[0]
        options?: Parameters<typeof client.v1.destinations.write_discover_catalog_result.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.write_discover_catalog_result.post>[0]
            options?: Parameters<
              typeof client.v1.destinations.write_discover_catalog_result.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.write_discover_catalog_result.post(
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

export function getPostV1DestinationDefinitionsUpdateKey() {
  return ['v1', '/v1/destination_definitions/update', 'POST'] as const
}

export function usePostV1DestinationDefinitionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.update.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.update.post(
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

export function getPostV1DestinationDefinitionsListKey() {
  return ['v1', '/v1/destination_definitions/list', 'POST'] as const
}

export function usePostV1DestinationDefinitionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.destination_definitions.list.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list.post(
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

export function getPostV1DestinationDefinitionsListLatestKey() {
  return ['v1', '/v1/destination_definitions/list_latest', 'POST'] as const
}

export function usePostV1DestinationDefinitionsListLatest<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListLatestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list_latest.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list_latest.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list_latest.post(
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

export function getPostV1DestinationDefinitionsGetKey() {
  return ['v1', '/v1/destination_definitions/get', 'POST'] as const
}

export function usePostV1DestinationDefinitionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.get.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.get.post(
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

export function getPostV1DestinationDefinitionsDeleteKey() {
  return ['v1', '/v1/destination_definitions/delete', 'POST'] as const
}

export function usePostV1DestinationDefinitionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.delete.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.delete.post(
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

export function getPostV1DestinationDefinitionsListPrivateKey() {
  return ['v1', '/v1/destination_definitions/list_private', 'POST'] as const
}

export function usePostV1DestinationDefinitionsListPrivate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListPrivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list_private.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.list_private.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.list_private.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list_private.post(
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

export function getPostV1DestinationDefinitionsListForWorkspaceKey() {
  return ['v1', '/v1/destination_definitions/list_for_workspace', 'POST'] as const
}

export function usePostV1DestinationDefinitionsListForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.list_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.list_for_workspace.post>[0]
            options?: Parameters<
              typeof client.v1.destination_definitions.list_for_workspace.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.list_for_workspace.post(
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

export function getPostV1DestinationDefinitionsListEnterpriseStubsForWorkspaceKey() {
  return ['v1', '/v1/destination_definitions/list_enterprise_stubs_for_workspace', 'POST'] as const
}

export function usePostV1DestinationDefinitionsListEnterpriseStubsForWorkspace<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
      >[0]
      options?: Parameters<
        typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsListEnterpriseStubsForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
        >[0]
        options?: Parameters<
          typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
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
              typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
            >[0]
            options?: Parameters<
              typeof client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.destination_definitions.list_enterprise_stubs_for_workspace.post(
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

export function getPostV1DestinationDefinitionsCreateCustomKey() {
  return ['v1', '/v1/destination_definitions/create_custom', 'POST'] as const
}

export function usePostV1DestinationDefinitionsCreateCustom<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsCreateCustomKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.create_custom.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.create_custom.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.create_custom.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.create_custom.post(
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

export function getPostV1DestinationDefinitionsGetForWorkspaceKey() {
  return ['v1', '/v1/destination_definitions/get_for_workspace', 'POST'] as const
}

export function usePostV1DestinationDefinitionsGetForWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsGetForWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.get_for_workspace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.get_for_workspace.post(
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

export function getPostV1DestinationDefinitionsGetForScopeKey() {
  return ['v1', '/v1/destination_definitions/get_for_scope', 'POST'] as const
}

export function usePostV1DestinationDefinitionsGetForScope<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_scope.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_scope.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.get_for_scope.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.get_for_scope.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsGetForScopeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.get_for_scope.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.get_for_scope.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.get_for_scope.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.get_for_scope.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.get_for_scope.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.get_for_scope.post(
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

export function getPostV1DestinationDefinitionsGrantDefinitionKey() {
  return ['v1', '/v1/destination_definitions/grant_definition', 'POST'] as const
}

export function usePostV1DestinationDefinitionsGrantDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsGrantDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.grant_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.grant_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.grant_definition.post(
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

export function getPostV1DestinationDefinitionsRevokeDefinitionKey() {
  return ['v1', '/v1/destination_definitions/revoke_definition', 'POST'] as const
}

export function usePostV1DestinationDefinitionsRevokeDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
      options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionsRevokeDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definitions.revoke_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
        options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[0]
            options?: Parameters<typeof client.v1.destination_definitions.revoke_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definitions.revoke_definition.post(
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

export function getPostV1ActorDefinitionVersionsGetForDestinationKey() {
  return ['v1', '/v1/actor_definition_versions/get_for_destination', 'POST'] as const
}

export function usePostV1ActorDefinitionVersionsGetForDestination<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.actor_definition_versions.get_for_destination.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_for_destination.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.actor_definition_versions.get_for_destination.post>[0]
      options?: Parameters<typeof client.v1.actor_definition_versions.get_for_destination.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ActorDefinitionVersionsGetForDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.actor_definition_versions.get_for_destination.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.actor_definition_versions.get_for_destination.post>[0]
        options?: Parameters<typeof client.v1.actor_definition_versions.get_for_destination.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.actor_definition_versions.get_for_destination.post>[0]
            options?: Parameters<
              typeof client.v1.actor_definition_versions.get_for_destination.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.actor_definition_versions.get_for_destination.post(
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

export function getPostV1DestinationDefinitionSpecificationsGetKey() {
  return ['v1', '/v1/destination_definition_specifications/get', 'POST'] as const
}

export function usePostV1DestinationDefinitionSpecificationsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
      options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionSpecificationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_definition_specifications.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
        options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_definition_specifications.get.post>[0]
            options?: Parameters<typeof client.v1.destination_definition_specifications.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_definition_specifications.get.post(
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

export function getPostV1DestinationDefinitionSpecificationsGetForDestinationKey() {
  return ['v1', '/v1/destination_definition_specifications/get_for_destination', 'POST'] as const
}

export function usePostV1DestinationDefinitionSpecificationsGetForDestination<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.destination_definition_specifications.get_for_destination.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<typeof client.v1.destination_definition_specifications.get_for_destination.post>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        typeof client.v1.destination_definition_specifications.get_for_destination.post
      >[0]
      options?: Parameters<
        typeof client.v1.destination_definition_specifications.get_for_destination.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationDefinitionSpecificationsGetForDestinationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            typeof client.v1.destination_definition_specifications.get_for_destination.post
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v1.destination_definition_specifications.get_for_destination.post
        >[0]
        options?: Parameters<
          typeof client.v1.destination_definition_specifications.get_for_destination.post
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
              typeof client.v1.destination_definition_specifications.get_for_destination.post
            >[0]
            options?: Parameters<
              typeof client.v1.destination_definition_specifications.get_for_destination.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.destination_definition_specifications.get_for_destination.post(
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

export function getPostV1DestinationsCreateKey() {
  return ['v1', '/v1/destinations/create', 'POST'] as const
}

export function usePostV1DestinationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.create.post>[0]
      options?: Parameters<typeof client.v1.destinations.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.create.post>[0]
        options?: Parameters<typeof client.v1.destinations.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.create.post>[0]
            options?: Parameters<typeof client.v1.destinations.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsUpdateKey() {
  return ['v1', '/v1/destinations/update', 'POST'] as const
}

export function usePostV1DestinationsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.update.post>[0]
      options?: Parameters<typeof client.v1.destinations.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.update.post>[0]
        options?: Parameters<typeof client.v1.destinations.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.update.post>[0]
            options?: Parameters<typeof client.v1.destinations.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsPartialUpdateKey() {
  return ['v1', '/v1/destinations/partial_update', 'POST'] as const
}

export function usePostV1DestinationsPartialUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.partial_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.partial_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.partial_update.post>[0]
      options?: Parameters<typeof client.v1.destinations.partial_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsPartialUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.partial_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.partial_update.post>[0]
        options?: Parameters<typeof client.v1.destinations.partial_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.partial_update.post>[0]
            options?: Parameters<typeof client.v1.destinations.partial_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.partial_update.post(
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

export function getPostV1DestinationsUpgradeVersionKey() {
  return ['v1', '/v1/destinations/upgrade_version', 'POST'] as const
}

export function usePostV1DestinationsUpgradeVersion<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.upgrade_version.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.upgrade_version.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.upgrade_version.post>[0]
      options?: Parameters<typeof client.v1.destinations.upgrade_version.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsUpgradeVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.upgrade_version.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.upgrade_version.post>[0]
        options?: Parameters<typeof client.v1.destinations.upgrade_version.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.upgrade_version.post>[0]
            options?: Parameters<typeof client.v1.destinations.upgrade_version.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.upgrade_version.post(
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

export function getPostV1DestinationsListKey() {
  return ['v1', '/v1/destinations/list', 'POST'] as const
}

export function usePostV1DestinationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.list.post>[0]
      options?: Parameters<typeof client.v1.destinations.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.list.post>[0]
        options?: Parameters<typeof client.v1.destinations.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.list.post>[0]
            options?: Parameters<typeof client.v1.destinations.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsListPaginatedKey() {
  return ['v1', '/v1/destinations/list_paginated', 'POST'] as const
}

export function usePostV1DestinationsListPaginated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.list_paginated.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.list_paginated.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.list_paginated.post>[0]
      options?: Parameters<typeof client.v1.destinations.list_paginated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsListPaginatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.list_paginated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.list_paginated.post>[0]
        options?: Parameters<typeof client.v1.destinations.list_paginated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.list_paginated.post>[0]
            options?: Parameters<typeof client.v1.destinations.list_paginated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.list_paginated.post(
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

export function getPostV1DestinationsGetKey() {
  return ['v1', '/v1/destinations/get', 'POST'] as const
}

export function usePostV1DestinationsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.destinations.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.get.post>[0]
      options?: Parameters<typeof client.v1.destinations.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.destinations.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.get.post>[0]
        options?: Parameters<typeof client.v1.destinations.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.get.post>[0]
            options?: Parameters<typeof client.v1.destinations.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsDiscoverSchemaKey() {
  return ['v1', '/v1/destinations/discover_schema', 'POST'] as const
}

export function usePostV1DestinationsDiscoverSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.discover_schema.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.discover_schema.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.discover_schema.post>[0]
      options?: Parameters<typeof client.v1.destinations.discover_schema.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsDiscoverSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.discover_schema.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.discover_schema.post>[0]
        options?: Parameters<typeof client.v1.destinations.discover_schema.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.discover_schema.post>[0]
            options?: Parameters<typeof client.v1.destinations.discover_schema.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.discover_schema.post(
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

export function getPostV1DestinationsGetCatalogForConnectionKey() {
  return ['v1', '/v1/destinations/get_catalog_for_connection', 'POST'] as const
}

export function usePostV1DestinationsGetCatalogForConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.get_catalog_for_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.get_catalog_for_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.get_catalog_for_connection.post>[0]
      options?: Parameters<typeof client.v1.destinations.get_catalog_for_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsGetCatalogForConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.get_catalog_for_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.get_catalog_for_connection.post>[0]
        options?: Parameters<typeof client.v1.destinations.get_catalog_for_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.get_catalog_for_connection.post>[0]
            options?: Parameters<typeof client.v1.destinations.get_catalog_for_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.get_catalog_for_connection.post(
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

export function getPostV1DestinationsSearchKey() {
  return ['v1', '/v1/destinations/search', 'POST'] as const
}

export function usePostV1DestinationsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.search.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.search.post>[0]
      options?: Parameters<typeof client.v1.destinations.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.search.post>[0]
        options?: Parameters<typeof client.v1.destinations.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.search.post>[0]
            options?: Parameters<typeof client.v1.destinations.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationsCheckConnectionKey() {
  return ['v1', '/v1/destinations/check_connection', 'POST'] as const
}

export function usePostV1DestinationsCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
      options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
        options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.check_connection.post>[0]
            options?: Parameters<typeof client.v1.destinations.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.check_connection.post(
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

export function getPostV1DestinationsCheckConnectionForUpdateKey() {
  return ['v1', '/v1/destinations/check_connection_for_update', 'POST'] as const
}

export function usePostV1DestinationsCheckConnectionForUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
      options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsCheckConnectionForUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.check_connection_for_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
        options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[0]
            options?: Parameters<typeof client.v1.destinations.check_connection_for_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.check_connection_for_update.post(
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

export function getPostV1DestinationsDeleteKey() {
  return ['v1', '/v1/destinations/delete', 'POST'] as const
}

export function usePostV1DestinationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.destinations.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destinations.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destinations.delete.post>[0]
      options?: Parameters<typeof client.v1.destinations.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destinations.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destinations.delete.post>[0]
        options?: Parameters<typeof client.v1.destinations.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destinations.delete.post>[0]
            options?: Parameters<typeof client.v1.destinations.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destinations.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsCreateKey() {
  return ['v1', '/v1/connections/create', 'POST'] as const
}

export function usePostV1ConnectionsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.create.post>[0]
      options?: Parameters<typeof client.v1.connections.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.create.post>[0]
        options?: Parameters<typeof client.v1.connections.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.create.post>[0]
            options?: Parameters<typeof client.v1.connections.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsUpdateKey() {
  return ['v1', '/v1/connections/update', 'POST'] as const
}

export function usePostV1ConnectionsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.update.post>[0]
      options?: Parameters<typeof client.v1.connections.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.update.post>[0]
        options?: Parameters<typeof client.v1.connections.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.update.post>[0]
            options?: Parameters<typeof client.v1.connections.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsUpdateWithReasonKey() {
  return ['v1', '/v1/connections/update_with_reason', 'POST'] as const
}

export function usePostV1ConnectionsUpdateWithReason<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.update_with_reason.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.update_with_reason.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.update_with_reason.post>[0]
      options?: Parameters<typeof client.v1.connections.update_with_reason.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsUpdateWithReasonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.update_with_reason.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.update_with_reason.post>[0]
        options?: Parameters<typeof client.v1.connections.update_with_reason.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.update_with_reason.post>[0]
            options?: Parameters<typeof client.v1.connections.update_with_reason.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.update_with_reason.post(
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

export function getPostV1ConnectionsListKey() {
  return ['v1', '/v1/connections/list', 'POST'] as const
}

export function usePostV1ConnectionsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.list.post>[0]
      options?: Parameters<typeof client.v1.connections.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connections.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.list.post>[0]
        options?: Parameters<typeof client.v1.connections.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.list.post>[0]
            options?: Parameters<typeof client.v1.connections.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsListPaginatedKey() {
  return ['v1', '/v1/connections/list_paginated', 'POST'] as const
}

export function usePostV1ConnectionsListPaginated<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.list_paginated.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.list_paginated.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.list_paginated.post>[0]
      options?: Parameters<typeof client.v1.connections.list_paginated.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsListPaginatedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.list_paginated.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.list_paginated.post>[0]
        options?: Parameters<typeof client.v1.connections.list_paginated.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.list_paginated.post>[0]
            options?: Parameters<typeof client.v1.connections.list_paginated.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.list_paginated.post(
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

export function getPostV1ConnectionsListAllKey() {
  return ['v1', '/v1/connections/list_all', 'POST'] as const
}

export function usePostV1ConnectionsListAll<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.list_all.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.list_all.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.list_all.post>[0]
      options?: Parameters<typeof client.v1.connections.list_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsListAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.list_all.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.list_all.post>[0]
        options?: Parameters<typeof client.v1.connections.list_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.list_all.post>[0]
            options?: Parameters<typeof client.v1.connections.list_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.list_all.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsStatusKey() {
  return ['v1', '/v1/connections/status', 'POST'] as const
}

export function usePostV1ConnectionsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.status.post>[0]
      options?: Parameters<typeof client.v1.connections.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.status.post>[0]
        options?: Parameters<typeof client.v1.connections.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.status.post>[0]
            options?: Parameters<typeof client.v1.connections.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsSyncProgressKey() {
  return ['v1', '/v1/connections/sync_progress', 'POST'] as const
}

export function usePostV1ConnectionsSyncProgress<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.sync_progress.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.sync_progress.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.sync_progress.post>[0]
      options?: Parameters<typeof client.v1.connections.sync_progress.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsSyncProgressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.sync_progress.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.sync_progress.post>[0]
        options?: Parameters<typeof client.v1.connections.sync_progress.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.sync_progress.post>[0]
            options?: Parameters<typeof client.v1.connections.sync_progress.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.sync_progress.post(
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

export function getPostV1ConnectionsHistoryUptimeKey() {
  return ['v1', '/v1/connections/history/uptime', 'POST'] as const
}

export function usePostV1ConnectionsHistoryUptime<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.history.uptime.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.history.uptime.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.history.uptime.post>[0]
      options?: Parameters<typeof client.v1.connections.history.uptime.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsHistoryUptimeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.history.uptime.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.history.uptime.post>[0]
        options?: Parameters<typeof client.v1.connections.history.uptime.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.history.uptime.post>[0]
            options?: Parameters<typeof client.v1.connections.history.uptime.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.history.uptime.post(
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

export function getPostV1ConnectionsHistoryDataKey() {
  return ['v1', '/v1/connections/history/data', 'POST'] as const
}

export function usePostV1ConnectionsHistoryData<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.history.data.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.history.data.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.history.data.post>[0]
      options?: Parameters<typeof client.v1.connections.history.data.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsHistoryDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.history.data.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.history.data.post>[0]
        options?: Parameters<typeof client.v1.connections.history.data.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.history.data.post>[0]
            options?: Parameters<typeof client.v1.connections.history.data.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.history.data.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsStreamHistoryKey() {
  return ['v1', '/v1/connections/stream_history', 'POST'] as const
}

export function usePostV1ConnectionsStreamHistory<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.stream_history.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.stream_history.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.stream_history.post>[0]
      options?: Parameters<typeof client.v1.connections.stream_history.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsStreamHistoryKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.stream_history.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.stream_history.post>[0]
        options?: Parameters<typeof client.v1.connections.stream_history.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.stream_history.post>[0]
            options?: Parameters<typeof client.v1.connections.stream_history.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.stream_history.post(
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

export function getPostV1ConnectionsEventsGetKey() {
  return ['v1', '/v1/connections/events/get', 'POST'] as const
}

export function usePostV1ConnectionsEventsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.events.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.events.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.events.get.post>[0]
      options?: Parameters<typeof client.v1.connections.events.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsEventsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.events.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.events.get.post>[0]
        options?: Parameters<typeof client.v1.connections.events.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.events.get.post>[0]
            options?: Parameters<typeof client.v1.connections.events.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.events.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsEventsListKey() {
  return ['v1', '/v1/connections/events/list', 'POST'] as const
}

export function usePostV1ConnectionsEventsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.events.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.events.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.events.list.post>[0]
      options?: Parameters<typeof client.v1.connections.events.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsEventsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.events.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.events.list.post>[0]
        options?: Parameters<typeof client.v1.connections.events.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.events.list.post>[0]
            options?: Parameters<typeof client.v1.connections.events.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.events.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsEventsListMinimalKey() {
  return ['v1', '/v1/connections/events/list_minimal', 'POST'] as const
}

export function usePostV1ConnectionsEventsListMinimal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.events.list_minimal.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.events.list_minimal.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.events.list_minimal.post>[0]
      options?: Parameters<typeof client.v1.connections.events.list_minimal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsEventsListMinimalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.events.list_minimal.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.events.list_minimal.post>[0]
        options?: Parameters<typeof client.v1.connections.events.list_minimal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.events.list_minimal.post>[0]
            options?: Parameters<typeof client.v1.connections.events.list_minimal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.events.list_minimal.post(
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

export function getPostV1ConnectionsEventsBackfillKey() {
  return ['v1', '/v1/connections/events/backfill', 'POST'] as const
}

export function usePostV1ConnectionsEventsBackfill<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.events.backfill.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.events.backfill.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.events.backfill.post>[0]
      options?: Parameters<typeof client.v1.connections.events.backfill.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsEventsBackfillKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.events.backfill.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.events.backfill.post>[0]
        options?: Parameters<typeof client.v1.connections.events.backfill.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.events.backfill.post>[0]
            options?: Parameters<typeof client.v1.connections.events.backfill.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.events.backfill.post(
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

export function getPostV1ConnectionsEventsListForJobKey() {
  return ['v1', '/v1/connections/events/list_for_job', 'POST'] as const
}

export function usePostV1ConnectionsEventsListForJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.events.list_for_job.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.events.list_for_job.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.events.list_for_job.post>[0]
      options?: Parameters<typeof client.v1.connections.events.list_for_job.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsEventsListForJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.events.list_for_job.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.events.list_for_job.post>[0]
        options?: Parameters<typeof client.v1.connections.events.list_for_job.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.events.list_for_job.post>[0]
            options?: Parameters<typeof client.v1.connections.events.list_for_job.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.events.list_for_job.post(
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

export function getPostV1ConnectionsLastJobPerStreamKey() {
  return ['v1', '/v1/connections/last_job_per_stream', 'POST'] as const
}

export function usePostV1ConnectionsLastJobPerStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.last_job_per_stream.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.last_job_per_stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.last_job_per_stream.post>[0]
      options?: Parameters<typeof client.v1.connections.last_job_per_stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsLastJobPerStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.last_job_per_stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.last_job_per_stream.post>[0]
        options?: Parameters<typeof client.v1.connections.last_job_per_stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.last_job_per_stream.post>[0]
            options?: Parameters<typeof client.v1.connections.last_job_per_stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.last_job_per_stream.post(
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

export function getPostV1ConnectionsGetKey() {
  return ['v1', '/v1/connections/get', 'POST'] as const
}

export function usePostV1ConnectionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.get.post>[0]
      options?: Parameters<typeof client.v1.connections.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connections.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.get.post>[0]
        options?: Parameters<typeof client.v1.connections.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.get.post>[0]
            options?: Parameters<typeof client.v1.connections.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsGetForJobKey() {
  return ['v1', '/v1/connections/getForJob', 'POST'] as const
}

export function usePostV1ConnectionsGetForJob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.getForJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.getForJob.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.getForJob.post>[0]
      options?: Parameters<typeof client.v1.connections.getForJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsGetForJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.getForJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.getForJob.post>[0]
        options?: Parameters<typeof client.v1.connections.getForJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.getForJob.post>[0]
            options?: Parameters<typeof client.v1.connections.getForJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.getForJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsListByActorDefinitionKey() {
  return ['v1', '/v1/connections/list_by_actor_definition', 'POST'] as const
}

export function usePostV1ConnectionsListByActorDefinition<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.list_by_actor_definition.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.list_by_actor_definition.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.list_by_actor_definition.post>[0]
      options?: Parameters<typeof client.v1.connections.list_by_actor_definition.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsListByActorDefinitionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.list_by_actor_definition.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.list_by_actor_definition.post>[0]
        options?: Parameters<typeof client.v1.connections.list_by_actor_definition.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.list_by_actor_definition.post>[0]
            options?: Parameters<typeof client.v1.connections.list_by_actor_definition.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.list_by_actor_definition.post(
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

export function getPostV1ConnectionsApplySchemaChangesKey() {
  return ['v1', '/v1/connections/apply_schema_changes', 'POST'] as const
}

export function usePostV1ConnectionsApplySchemaChanges<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.apply_schema_changes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.apply_schema_changes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.apply_schema_changes.post>[0]
      options?: Parameters<typeof client.v1.connections.apply_schema_changes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsApplySchemaChangesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.apply_schema_changes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.apply_schema_changes.post>[0]
        options?: Parameters<typeof client.v1.connections.apply_schema_changes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.apply_schema_changes.post>[0]
            options?: Parameters<typeof client.v1.connections.apply_schema_changes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.apply_schema_changes.post(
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

export function getPostV1ConnectionsPostprocessDiscoveredCatalogKey() {
  return ['v1', '/v1/connections/postprocess_discovered_catalog', 'POST'] as const
}

export function usePostV1ConnectionsPostprocessDiscoveredCatalog<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.postprocess_discovered_catalog.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.postprocess_discovered_catalog.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.postprocess_discovered_catalog.post>[0]
      options?: Parameters<typeof client.v1.connections.postprocess_discovered_catalog.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsPostprocessDiscoveredCatalogKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.postprocess_discovered_catalog.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.postprocess_discovered_catalog.post>[0]
        options?: Parameters<typeof client.v1.connections.postprocess_discovered_catalog.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.postprocess_discovered_catalog.post>[0]
            options?: Parameters<
              typeof client.v1.connections.postprocess_discovered_catalog.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.postprocess_discovered_catalog.post(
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

export function getPostV1ConnectionsGetContextKey() {
  return ['v1', '/v1/connections/get_context', 'POST'] as const
}

export function usePostV1ConnectionsGetContext<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.get_context.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.get_context.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.get_context.post>[0]
      options?: Parameters<typeof client.v1.connections.get_context.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsGetContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.get_context.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.get_context.post>[0]
        options?: Parameters<typeof client.v1.connections.get_context.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.get_context.post>[0]
            options?: Parameters<typeof client.v1.connections.get_context.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.get_context.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StateGetKey() {
  return ['v1', '/v1/state/get', 'POST'] as const
}

export function usePostV1StateGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.state.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.state.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.state.get.post>[0]
      options?: Parameters<typeof client.v1.state.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StateGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.state.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.state.get.post>[0]
        options?: Parameters<typeof client.v1.state.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.state.get.post>[0]
            options?: Parameters<typeof client.v1.state.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.state.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StateCreateOrUpdateKey() {
  return ['v1', '/v1/state/create_or_update', 'POST'] as const
}

export function usePostV1StateCreateOrUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.state.create_or_update.post>[0]
      options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StateCreateOrUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.state.create_or_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.state.create_or_update.post>[0]
        options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.state.create_or_update.post>[0]
            options?: Parameters<typeof client.v1.state.create_or_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.state.create_or_update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StateCreateOrUpdateSafeKey() {
  return ['v1', '/v1/state/create_or_update_safe', 'POST'] as const
}

export function usePostV1StateCreateOrUpdateSafe<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.state.create_or_update_safe.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.state.create_or_update_safe.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.state.create_or_update_safe.post>[0]
      options?: Parameters<typeof client.v1.state.create_or_update_safe.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StateCreateOrUpdateSafeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.state.create_or_update_safe.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.state.create_or_update_safe.post>[0]
        options?: Parameters<typeof client.v1.state.create_or_update_safe.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.state.create_or_update_safe.post>[0]
            options?: Parameters<typeof client.v1.state.create_or_update_safe.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.state.create_or_update_safe.post(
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

export function getPostV1ConnectionsSearchKey() {
  return ['v1', '/v1/connections/search', 'POST'] as const
}

export function usePostV1ConnectionsSearch<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.search.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.search.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.search.post>[0]
      options?: Parameters<typeof client.v1.connections.search.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsSearchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.search.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.search.post>[0]
        options?: Parameters<typeof client.v1.connections.search.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.search.post>[0]
            options?: Parameters<typeof client.v1.connections.search.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.search.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsDeleteKey() {
  return ['v1', '/v1/connections/delete', 'POST'] as const
}

export function usePostV1ConnectionsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.delete.post>[0]
      options?: Parameters<typeof client.v1.connections.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.delete.post>[0]
        options?: Parameters<typeof client.v1.connections.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.delete.post>[0]
            options?: Parameters<typeof client.v1.connections.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsSyncKey() {
  return ['v1', '/v1/connections/sync', 'POST'] as const
}

export function usePostV1ConnectionsSync<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.sync.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.sync.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.sync.post>[0]
      options?: Parameters<typeof client.v1.connections.sync.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsSyncKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.connections.sync.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.sync.post>[0]
        options?: Parameters<typeof client.v1.connections.sync.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.sync.post>[0]
            options?: Parameters<typeof client.v1.connections.sync.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.sync.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsResetKey() {
  return ['v1', '/v1/connections/reset', 'POST'] as const
}

export function usePostV1ConnectionsReset<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.reset.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.reset.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.reset.post>[0]
      options?: Parameters<typeof client.v1.connections.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.reset.post>[0]
        options?: Parameters<typeof client.v1.connections.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.reset.post>[0]
            options?: Parameters<typeof client.v1.connections.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.reset.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsClearKey() {
  return ['v1', '/v1/connections/clear', 'POST'] as const
}

export function usePostV1ConnectionsClear<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.clear.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.connections.clear.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.clear.post>[0]
      options?: Parameters<typeof client.v1.connections.clear.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.clear.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.clear.post>[0]
        options?: Parameters<typeof client.v1.connections.clear.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.clear.post>[0]
            options?: Parameters<typeof client.v1.connections.clear.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsAutoDisableKey() {
  return ['v1', '/v1/connections/auto_disable', 'POST'] as const
}

export function usePostV1ConnectionsAutoDisable<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.auto_disable.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.auto_disable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.auto_disable.post>[0]
      options?: Parameters<typeof client.v1.connections.auto_disable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsAutoDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.auto_disable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.auto_disable.post>[0]
        options?: Parameters<typeof client.v1.connections.auto_disable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.auto_disable.post>[0]
            options?: Parameters<typeof client.v1.connections.auto_disable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.auto_disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsClearStreamKey() {
  return ['v1', '/v1/connections/clear/stream', 'POST'] as const
}

export function usePostV1ConnectionsClearStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.clear.stream.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.clear.stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.clear.stream.post>[0]
      options?: Parameters<typeof client.v1.connections.clear.stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsClearStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.clear.stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.clear.stream.post>[0]
        options?: Parameters<typeof client.v1.connections.clear.stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.clear.stream.post>[0]
            options?: Parameters<typeof client.v1.connections.clear.stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.clear.stream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsResetStreamKey() {
  return ['v1', '/v1/connections/reset/stream', 'POST'] as const
}

export function usePostV1ConnectionsResetStream<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connections.reset.stream.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.reset.stream.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.reset.stream.post>[0]
      options?: Parameters<typeof client.v1.connections.reset.stream.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsResetStreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.reset.stream.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.reset.stream.post>[0]
        options?: Parameters<typeof client.v1.connections.reset.stream.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.reset.stream.post>[0]
            options?: Parameters<typeof client.v1.connections.reset.stream.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.reset.stream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectionsRefreshKey() {
  return ['v1', '/v1/connections/refresh', 'POST'] as const
}

export function usePostV1ConnectionsRefresh<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connections.refresh.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connections.refresh.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connections.refresh.post>[0]
      options?: Parameters<typeof client.v1.connections.refresh.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectionsRefreshKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connections.refresh.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connections.refresh.post>[0]
        options?: Parameters<typeof client.v1.connections.refresh.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connections.refresh.post>[0]
            options?: Parameters<typeof client.v1.connections.refresh.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connections.refresh.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsCheckKey() {
  return ['v1', '/v1/operations/check', 'POST'] as const
}

export function usePostV1OperationsCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.check.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.check.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.check.post>[0]
      options?: Parameters<typeof client.v1.operations.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.operations.check.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.check.post>[0]
        options?: Parameters<typeof client.v1.operations.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.check.post>[0]
            options?: Parameters<typeof client.v1.operations.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsCreateKey() {
  return ['v1', '/v1/operations/create', 'POST'] as const
}

export function usePostV1OperationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.create.post>[0]
      options?: Parameters<typeof client.v1.operations.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.operations.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.create.post>[0]
        options?: Parameters<typeof client.v1.operations.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.create.post>[0]
            options?: Parameters<typeof client.v1.operations.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsUpdateKey() {
  return ['v1', '/v1/operations/update', 'POST'] as const
}

export function usePostV1OperationsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.update.post>[0]
      options?: Parameters<typeof client.v1.operations.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.operations.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.update.post>[0]
        options?: Parameters<typeof client.v1.operations.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.update.post>[0]
            options?: Parameters<typeof client.v1.operations.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsListKey() {
  return ['v1', '/v1/operations/list', 'POST'] as const
}

export function usePostV1OperationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.list.post>[0]
      options?: Parameters<typeof client.v1.operations.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.operations.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.list.post>[0]
        options?: Parameters<typeof client.v1.operations.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.list.post>[0]
            options?: Parameters<typeof client.v1.operations.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsGetKey() {
  return ['v1', '/v1/operations/get', 'POST'] as const
}

export function usePostV1OperationsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.get.post>[0]
      options?: Parameters<typeof client.v1.operations.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.operations.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.get.post>[0]
        options?: Parameters<typeof client.v1.operations.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.get.post>[0]
            options?: Parameters<typeof client.v1.operations.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OperationsDeleteKey() {
  return ['v1', '/v1/operations/delete', 'POST'] as const
}

export function usePostV1OperationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.operations.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.operations.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.operations.delete.post>[0]
      options?: Parameters<typeof client.v1.operations.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OperationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.operations.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.operations.delete.post>[0]
        options?: Parameters<typeof client.v1.operations.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.operations.delete.post>[0]
            options?: Parameters<typeof client.v1.operations.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.operations.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SchedulerSourcesCheckConnectionKey() {
  return ['v1', '/v1/scheduler/sources/check_connection', 'POST'] as const
}

export function usePostV1SchedulerSourcesCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
      options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulerSourcesCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scheduler.sources.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
        options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[0]
            options?: Parameters<typeof client.v1.scheduler.sources.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scheduler.sources.check_connection.post(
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

export function getPostV1SchedulerSourcesDiscoverSchemaKey() {
  return ['v1', '/v1/scheduler/sources/discover_schema', 'POST'] as const
}

export function usePostV1SchedulerSourcesDiscoverSchema<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
      options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulerSourcesDiscoverSchemaKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scheduler.sources.discover_schema.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
        options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[0]
            options?: Parameters<typeof client.v1.scheduler.sources.discover_schema.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scheduler.sources.discover_schema.post(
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

export function getPostV1SchedulerDestinationsCheckConnectionKey() {
  return ['v1', '/v1/scheduler/destinations/check_connection', 'POST'] as const
}

export function usePostV1SchedulerDestinationsCheckConnection<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
      options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SchedulerDestinationsCheckConnectionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scheduler.destinations.check_connection.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
        options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[0]
            options?: Parameters<typeof client.v1.scheduler.destinations.check_connection.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scheduler.destinations.check_connection.post(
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

export function getPostV1SourceOauthsOauthParamsCreateKey() {
  return ['v1', '/v1/source_oauths/oauth_params/create', 'POST'] as const
}

export function usePostV1SourceOauthsOauthParamsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsOauthParamsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.oauth_params.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.oauth_params.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.oauth_params.create.post(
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

export function getPostV1SourceOauthsGetConsentUrlKey() {
  return ['v1', '/v1/source_oauths/get_consent_url', 'POST'] as const
}

export function usePostV1SourceOauthsGetConsentUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsGetConsentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.get_consent_url.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.get_consent_url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.get_consent_url.post(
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

export function getPostV1SourceOauthsGetEmbeddedConsentUrlKey() {
  return ['v1', '/v1/source_oauths/get_embedded_consent_url', 'POST'] as const
}

export function usePostV1SourceOauthsGetEmbeddedConsentUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.get_embedded_consent_url.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.get_embedded_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.get_embedded_consent_url.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.get_embedded_consent_url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsGetEmbeddedConsentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.get_embedded_consent_url.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.get_embedded_consent_url.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.get_embedded_consent_url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.get_embedded_consent_url.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.get_embedded_consent_url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.get_embedded_consent_url.post(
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

export function getPostV1ConnectorBuilderProjectsGetOauthConsentUrlKey() {
  return ['v1', '/v1/connector_builder_projects/get_oauth_consent_url', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsGetOauthConsentUrl<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.connector_builder_projects.get_oauth_consent_url.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_oauth_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.get_oauth_consent_url.post>[0]
      options?: Parameters<
        typeof client.v1.connector_builder_projects.get_oauth_consent_url.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsGetOauthConsentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.get_oauth_consent_url.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.get_oauth_consent_url.post>[0]
        options?: Parameters<
          typeof client.v1.connector_builder_projects.get_oauth_consent_url.post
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
              typeof client.v1.connector_builder_projects.get_oauth_consent_url.post
            >[0]
            options?: Parameters<
              typeof client.v1.connector_builder_projects.get_oauth_consent_url.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.connector_builder_projects.get_oauth_consent_url.post(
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

export function getPostV1SourceOauthsCompleteOauthKey() {
  return ['v1', '/v1/source_oauths/complete_oauth', 'POST'] as const
}

export function usePostV1SourceOauthsCompleteOauth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsCompleteOauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.complete_oauth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.complete_oauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.complete_oauth.post(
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

export function getPostV1ConnectorBuilderProjectsCompleteOauthKey() {
  return ['v1', '/v1/connector_builder_projects/complete_oauth', 'POST'] as const
}

export function usePostV1ConnectorBuilderProjectsCompleteOauth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_builder_projects.complete_oauth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_builder_projects.complete_oauth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_builder_projects.complete_oauth.post>[0]
      options?: Parameters<typeof client.v1.connector_builder_projects.complete_oauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorBuilderProjectsCompleteOauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_builder_projects.complete_oauth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_builder_projects.complete_oauth.post>[0]
        options?: Parameters<typeof client.v1.connector_builder_projects.complete_oauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_builder_projects.complete_oauth.post>[0]
            options?: Parameters<typeof client.v1.connector_builder_projects.complete_oauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_builder_projects.complete_oauth.post(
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

export function getPostV1SourceOauthsRevokeKey() {
  return ['v1', '/v1/source_oauths/revoke', 'POST'] as const
}

export function usePostV1SourceOauthsRevoke<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.source_oauths.revoke.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.revoke.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.revoke.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.revoke.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsRevokeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.revoke.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.revoke.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.revoke.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.revoke.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.revoke.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.revoke.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SourceOauthsGetScopesKey() {
  return ['v1', '/v1/source_oauths/get_scopes', 'POST'] as const
}

export function usePostV1SourceOauthsGetScopes<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.source_oauths.get_scopes.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.source_oauths.get_scopes.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.source_oauths.get_scopes.post>[0]
      options?: Parameters<typeof client.v1.source_oauths.get_scopes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SourceOauthsGetScopesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.source_oauths.get_scopes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.source_oauths.get_scopes.post>[0]
        options?: Parameters<typeof client.v1.source_oauths.get_scopes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.source_oauths.get_scopes.post>[0]
            options?: Parameters<typeof client.v1.source_oauths.get_scopes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.source_oauths.get_scopes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DestinationOauthsGetConsentUrlKey() {
  return ['v1', '/v1/destination_oauths/get_consent_url', 'POST'] as const
}

export function usePostV1DestinationOauthsGetConsentUrl<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationOauthsGetConsentUrlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_oauths.get_consent_url.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
        options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.get_consent_url.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_oauths.get_consent_url.post(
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

export function getPostV1DestinationOauthsCompleteOauthKey() {
  return ['v1', '/v1/destination_oauths/complete_oauth', 'POST'] as const
}

export function usePostV1DestinationOauthsCompleteOauth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationOauthsCompleteOauthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_oauths.complete_oauth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
        options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.complete_oauth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_oauths.complete_oauth.post(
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

export function getPostV1DestinationOauthsOauthParamsCreateKey() {
  return ['v1', '/v1/destination_oauths/oauth_params/create', 'POST'] as const
}

export function usePostV1DestinationOauthsOauthParamsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
      options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DestinationOauthsOauthParamsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.destination_oauths.oauth_params.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
        options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[0]
            options?: Parameters<typeof client.v1.destination_oauths.oauth_params.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.destination_oauths.oauth_params.create.post(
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

export function getPostV1WebBackendCheckUpdatesKey() {
  return ['v1', '/v1/web_backend/check_updates', 'POST'] as const
}

export function usePostV1WebBackendCheckUpdates<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
      options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendCheckUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.check_updates.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
        options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.web_backend.check_updates.post>[0]
            options?: Parameters<typeof client.v1.web_backend.check_updates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.check_updates.post(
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

export function getPostV1WebBackendMappersValidateKey() {
  return ['v1', '/v1/web_backend/mappers/validate', 'POST'] as const
}

export function usePostV1WebBackendMappersValidate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.mappers.validate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.mappers.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.mappers.validate.post>[0]
      options?: Parameters<typeof client.v1.web_backend.mappers.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendMappersValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.mappers.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.mappers.validate.post>[0]
        options?: Parameters<typeof client.v1.web_backend.mappers.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.mappers.validate.post>[0]
            options?: Parameters<typeof client.v1.web_backend.mappers.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.mappers.validate.post(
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

export function getPostV1WebBackendConnectionsListKey() {
  return ['v1', '/v1/web_backend/connections/list', 'POST'] as const
}

export function usePostV1WebBackendConnectionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.list.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.list.post(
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

export function getPostV1WebBackendConnectionsStatusCountsKey() {
  return ['v1', '/v1/web_backend/connections/status_counts', 'POST'] as const
}

export function usePostV1WebBackendConnectionsStatusCounts<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.status_counts.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.status_counts.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.status_counts.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.status_counts.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsStatusCountsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.status_counts.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.status_counts.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.status_counts.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.status_counts.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.status_counts.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.status_counts.post(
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

export function getPostV1WebBackendConnectionsGetKey() {
  return ['v1', '/v1/web_backend/connections/get', 'POST'] as const
}

export function usePostV1WebBackendConnectionsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.get.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.get.post(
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

export function getPostV1WebBackendConnectionsCreateKey() {
  return ['v1', '/v1/web_backend/connections/create', 'POST'] as const
}

export function usePostV1WebBackendConnectionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.create.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.create.post(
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

export function getPostV1WebBackendConnectionsUpdateKey() {
  return ['v1', '/v1/web_backend/connections/update', 'POST'] as const
}

export function usePostV1WebBackendConnectionsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
      options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendConnectionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.connections.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
        options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.connections.update.post>[0]
            options?: Parameters<typeof client.v1.web_backend.connections.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.connections.update.post(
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

export function getPostV1WebBackendDescribeCronExpressionKey() {
  return ['v1', '/v1/web_backend/describe_cron_expression', 'POST'] as const
}

export function usePostV1WebBackendDescribeCronExpression<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.describe_cron_expression.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.describe_cron_expression.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.describe_cron_expression.post>[0]
      options?: Parameters<typeof client.v1.web_backend.describe_cron_expression.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendDescribeCronExpressionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.describe_cron_expression.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.describe_cron_expression.post>[0]
        options?: Parameters<typeof client.v1.web_backend.describe_cron_expression.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.describe_cron_expression.post>[0]
            options?: Parameters<typeof client.v1.web_backend.describe_cron_expression.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.describe_cron_expression.post(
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

export function getPostV1WebBackendStateGetTypeKey() {
  return ['v1', '/v1/web_backend/state/get_type', 'POST'] as const
}

export function usePostV1WebBackendStateGetType<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
      options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendStateGetTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.state.get_type.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
        options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.state.get_type.post>[0]
            options?: Parameters<typeof client.v1.web_backend.state.get_type.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.state.get_type.post(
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

export function getPostV1WebBackendWorkspaceStateKey() {
  return ['v1', '/v1/web_backend/workspace/state', 'POST'] as const
}

export function usePostV1WebBackendWorkspaceState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
      options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WebBackendWorkspaceStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.workspace.state.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
        options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.web_backend.workspace.state.post>[0]
            options?: Parameters<typeof client.v1.web_backend.workspace.state.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.web_backend.workspace.state.post(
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

export function getGetV1WebBackendConfigKey() {
  return ['v1', '/v1/web_backend/config'] as const
}

export function useGetV1WebBackendConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.web_backend.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.web_backend.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.web_backend.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WebBackendConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.web_backend.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1WebBackendConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.web_backend.config.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.web_backend.config.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.web_backend.config.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1WebBackendConfigKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.web_backend.config.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.web_backend.config.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1JobsCreateKey() {
  return ['v1', '/v1/jobs/create', 'POST'] as const
}

export function usePostV1JobsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.create.post>[0]
      options?: Parameters<typeof client.v1.jobs.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.create.post>[0]
        options?: Parameters<typeof client.v1.jobs.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.create.post>[0]
            options?: Parameters<typeof client.v1.jobs.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsJobSuccessWithAttemptNumberKey() {
  return ['v1', '/v1/jobs/job_success_with_attempt_number', 'POST'] as const
}

export function usePostV1JobsJobSuccessWithAttemptNumber<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.job_success_with_attempt_number.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.job_success_with_attempt_number.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.job_success_with_attempt_number.post>[0]
      options?: Parameters<typeof client.v1.jobs.job_success_with_attempt_number.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsJobSuccessWithAttemptNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.job_success_with_attempt_number.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.job_success_with_attempt_number.post>[0]
        options?: Parameters<typeof client.v1.jobs.job_success_with_attempt_number.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.job_success_with_attempt_number.post>[0]
            options?: Parameters<typeof client.v1.jobs.job_success_with_attempt_number.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.job_success_with_attempt_number.post(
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

export function getPostV1JobsListKey() {
  return ['v1', '/v1/jobs/list', 'POST'] as const
}

export function usePostV1JobsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.list.post>[0]
      options?: Parameters<typeof client.v1.jobs.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.list.post>[0]
        options?: Parameters<typeof client.v1.jobs.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.list.post>[0]
            options?: Parameters<typeof client.v1.jobs.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsListForWorkspacesKey() {
  return ['v1', '/v1/jobs/list_for_workspaces', 'POST'] as const
}

export function usePostV1JobsListForWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.list_for_workspaces.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.list_for_workspaces.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.list_for_workspaces.post>[0]
      options?: Parameters<typeof client.v1.jobs.list_for_workspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsListForWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.list_for_workspaces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.list_for_workspaces.post>[0]
        options?: Parameters<typeof client.v1.jobs.list_for_workspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.list_for_workspaces.post>[0]
            options?: Parameters<typeof client.v1.jobs.list_for_workspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.list_for_workspaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetKey() {
  return ['v1', '/v1/jobs/get', 'POST'] as const
}

export function usePostV1JobsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get.post>[0]
      options?: Parameters<typeof client.v1.jobs.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get.post>[0]
        options?: Parameters<typeof client.v1.jobs.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get.post>[0]
            options?: Parameters<typeof client.v1.jobs.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetLastReplicationJobKey() {
  return ['v1', '/v1/jobs/get_last_replication_job', 'POST'] as const
}

export function usePostV1JobsGetLastReplicationJob<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetLastReplicationJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_last_replication_job.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_last_replication_job.post(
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

export function getPostV1JobsGetLastReplicationJobWithCancelKey() {
  return ['v1', '/v1/jobs/get_last_replication_job_with_cancel', 'POST'] as const
}

export function usePostV1JobsGetLastReplicationJobWithCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetLastReplicationJobWithCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_last_replication_job_with_cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_last_replication_job_with_cancel.post(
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

export function getPostV1JobsGetWithoutLogsKey() {
  return ['v1', '/v1/jobs/get_without_logs', 'POST'] as const
}

export function usePostV1JobsGetWithoutLogs<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_without_logs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_without_logs.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_without_logs.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_without_logs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetWithoutLogsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.get_without_logs.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_without_logs.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_without_logs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_without_logs.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_without_logs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_without_logs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetLightKey() {
  return ['v1', '/v1/jobs/get_light', 'POST'] as const
}

export function usePostV1JobsGetLight<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_light.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetLightKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.get_light.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_light.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_light.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_light.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_light.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsCancelKey() {
  return ['v1', '/v1/jobs/cancel', 'POST'] as const
}

export function usePostV1JobsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.cancel.post>[0]
      options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.cancel.post>[0]
        options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.cancel.post>[0]
            options?: Parameters<typeof client.v1.jobs.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetDebugInfoKey() {
  return ['v1', '/v1/jobs/get_debug_info', 'POST'] as const
}

export function usePostV1JobsGetDebugInfo<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetDebugInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.get_debug_info.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_debug_info.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_debug_info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_debug_info.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsGetInputKey() {
  return ['v1', '/v1/jobs/get_input', 'POST'] as const
}

export function usePostV1JobsGetInput<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.get_input.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.get_input.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.get_input.post>[0]
      options?: Parameters<typeof client.v1.jobs.get_input.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetInputKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.get_input.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.get_input.post>[0]
        options?: Parameters<typeof client.v1.jobs.get_input.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.get_input.post>[0]
            options?: Parameters<typeof client.v1.jobs.get_input.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.get_input.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsFailNonTerminalKey() {
  return ['v1', '/v1/jobs/fail_non_terminal', 'POST'] as const
}

export function usePostV1JobsFailNonTerminal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.fail_non_terminal.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.fail_non_terminal.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.fail_non_terminal.post>[0]
      options?: Parameters<typeof client.v1.jobs.fail_non_terminal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsFailNonTerminalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.fail_non_terminal.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.fail_non_terminal.post>[0]
        options?: Parameters<typeof client.v1.jobs.fail_non_terminal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.fail_non_terminal.post>[0]
            options?: Parameters<typeof client.v1.jobs.fail_non_terminal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.fail_non_terminal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsReportJobStartKey() {
  return ['v1', '/v1/jobs/reportJobStart', 'POST'] as const
}

export function usePostV1JobsReportJobStart<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.reportJobStart.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.reportJobStart.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.reportJobStart.post>[0]
      options?: Parameters<typeof client.v1.jobs.reportJobStart.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsReportJobStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.reportJobStart.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.reportJobStart.post>[0]
        options?: Parameters<typeof client.v1.jobs.reportJobStart.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.reportJobStart.post>[0]
            options?: Parameters<typeof client.v1.jobs.reportJobStart.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.reportJobStart.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsSetJobQueuedKey() {
  return ['v1', '/v1/jobs/setJobQueued', 'POST'] as const
}

export function usePostV1JobsSetJobQueued<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.setJobQueued.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.setJobQueued.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.setJobQueued.post>[0]
      options?: Parameters<typeof client.v1.jobs.setJobQueued.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsSetJobQueuedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.setJobQueued.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.setJobQueued.post>[0]
        options?: Parameters<typeof client.v1.jobs.setJobQueued.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.setJobQueued.post>[0]
            options?: Parameters<typeof client.v1.jobs.setJobQueued.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.setJobQueued.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsCancelQueuedJobKey() {
  return ['v1', '/v1/jobs/cancelQueuedJob', 'POST'] as const
}

export function usePostV1JobsCancelQueuedJob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.cancelQueuedJob.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.cancelQueuedJob.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.cancelQueuedJob.post>[0]
      options?: Parameters<typeof client.v1.jobs.cancelQueuedJob.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsCancelQueuedJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.cancelQueuedJob.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.cancelQueuedJob.post>[0]
        options?: Parameters<typeof client.v1.jobs.cancelQueuedJob.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.cancelQueuedJob.post>[0]
            options?: Parameters<typeof client.v1.jobs.cancelQueuedJob.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.cancelQueuedJob.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsCheckDataWorkerCapacityKey() {
  return ['v1', '/v1/jobs/checkDataWorkerCapacity', 'POST'] as const
}

export function usePostV1JobsCheckDataWorkerCapacity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.checkDataWorkerCapacity.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.checkDataWorkerCapacity.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.checkDataWorkerCapacity.post>[0]
      options?: Parameters<typeof client.v1.jobs.checkDataWorkerCapacity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsCheckDataWorkerCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.checkDataWorkerCapacity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.checkDataWorkerCapacity.post>[0]
        options?: Parameters<typeof client.v1.jobs.checkDataWorkerCapacity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.checkDataWorkerCapacity.post>[0]
            options?: Parameters<typeof client.v1.jobs.checkDataWorkerCapacity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.checkDataWorkerCapacity.post(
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

export function getPostV1JobsGetWebhookConfigKey() {
  return ['v1', '/v1/jobs/getWebhookConfig', 'POST'] as const
}

export function usePostV1JobsGetWebhookConfig<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.getWebhookConfig.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.getWebhookConfig.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.getWebhookConfig.post>[0]
      options?: Parameters<typeof client.v1.jobs.getWebhookConfig.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsGetWebhookConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.getWebhookConfig.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.getWebhookConfig.post>[0]
        options?: Parameters<typeof client.v1.jobs.getWebhookConfig.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.getWebhookConfig.post>[0]
            options?: Parameters<typeof client.v1.jobs.getWebhookConfig.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.getWebhookConfig.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsJobFailureKey() {
  return ['v1', '/v1/jobs/job_failure', 'POST'] as const
}

export function usePostV1JobsJobFailure<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.job_failure.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.job_failure.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.job_failure.post>[0]
      options?: Parameters<typeof client.v1.jobs.job_failure.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsJobFailureKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.job_failure.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.job_failure.post>[0]
        options?: Parameters<typeof client.v1.jobs.job_failure.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.job_failure.post>[0]
            options?: Parameters<typeof client.v1.jobs.job_failure.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.job_failure.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsDeleteStreamResetRecordsKey() {
  return ['v1', '/v1/jobs/delete_stream_reset_records', 'POST'] as const
}

export function usePostV1JobsDeleteStreamResetRecords<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.delete_stream_reset_records.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.delete_stream_reset_records.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.delete_stream_reset_records.post>[0]
      options?: Parameters<typeof client.v1.jobs.delete_stream_reset_records.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsDeleteStreamResetRecordsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.delete_stream_reset_records.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.delete_stream_reset_records.post>[0]
        options?: Parameters<typeof client.v1.jobs.delete_stream_reset_records.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.delete_stream_reset_records.post>[0]
            options?: Parameters<typeof client.v1.jobs.delete_stream_reset_records.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.delete_stream_reset_records.post(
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

export function getPostV1JobsExplainKey() {
  return ['v1', '/v1/jobs/explain', 'POST'] as const
}

export function usePostV1JobsExplain<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.explain.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.explain.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.explain.post>[0]
      options?: Parameters<typeof client.v1.jobs.explain.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsExplainKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.explain.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.explain.post>[0]
        options?: Parameters<typeof client.v1.jobs.explain.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.explain.post>[0]
            options?: Parameters<typeof client.v1.jobs.explain.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.explain.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsEvaluateOutlierKey() {
  return ['v1', '/v1/jobs/evaluate_outlier', 'POST'] as const
}

export function usePostV1JobsEvaluateOutlier<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.evaluate_outlier.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.evaluate_outlier.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.evaluate_outlier.post>[0]
      options?: Parameters<typeof client.v1.jobs.evaluate_outlier.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsEvaluateOutlierKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.evaluate_outlier.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.evaluate_outlier.post>[0]
        options?: Parameters<typeof client.v1.jobs.evaluate_outlier.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.evaluate_outlier.post>[0]
            options?: Parameters<typeof client.v1.jobs.evaluate_outlier.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.evaluate_outlier.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsFinalizeKey() {
  return ['v1', '/v1/jobs/finalize', 'POST'] as const
}

export function usePostV1JobsFinalize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.finalize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.jobs.finalize.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.finalize.post>[0]
      options?: Parameters<typeof client.v1.jobs.finalize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsFinalizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.jobs.finalize.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.finalize.post>[0]
        options?: Parameters<typeof client.v1.jobs.finalize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.finalize.post>[0]
            options?: Parameters<typeof client.v1.jobs.finalize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.finalize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersGetKey() {
  return ['v1', '/v1/users/get', 'POST'] as const
}

export function usePostV1UsersGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.get.post>[0]
      options?: Parameters<typeof client.v1.users.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.users.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.get.post>[0]
        options?: Parameters<typeof client.v1.users.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.get.post>[0]
            options?: Parameters<typeof client.v1.users.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersGetByAuthIdKey() {
  return ['v1', '/v1/users/get_by_auth_id', 'POST'] as const
}

export function usePostV1UsersGetByAuthId<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get_by_auth_id.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.get_by_auth_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.get_by_auth_id.post>[0]
      options?: Parameters<typeof client.v1.users.get_by_auth_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersGetByAuthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.get_by_auth_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.get_by_auth_id.post>[0]
        options?: Parameters<typeof client.v1.users.get_by_auth_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.get_by_auth_id.post>[0]
            options?: Parameters<typeof client.v1.users.get_by_auth_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.get_by_auth_id.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersGetByEmailKey() {
  return ['v1', '/v1/users/get_by_email', 'POST'] as const
}

export function usePostV1UsersGetByEmail<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.get_by_email.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.get_by_email.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.get_by_email.post>[0]
      options?: Parameters<typeof client.v1.users.get_by_email.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersGetByEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.get_by_email.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.get_by_email.post>[0]
        options?: Parameters<typeof client.v1.users.get_by_email.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.get_by_email.post>[0]
            options?: Parameters<typeof client.v1.users.get_by_email.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.get_by_email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersGetOrCreateByAuthIdKey() {
  return ['v1', '/v1/users/get_or_create_by_auth_id', 'POST'] as const
}

export function usePostV1UsersGetOrCreateByAuthId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.users.get_or_create_by_auth_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.get_or_create_by_auth_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.get_or_create_by_auth_id.post>[0]
      options?: Parameters<typeof client.v1.users.get_or_create_by_auth_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersGetOrCreateByAuthIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.get_or_create_by_auth_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.get_or_create_by_auth_id.post>[0]
        options?: Parameters<typeof client.v1.users.get_or_create_by_auth_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.get_or_create_by_auth_id.post>[0]
            options?: Parameters<typeof client.v1.users.get_or_create_by_auth_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.get_or_create_by_auth_id.post(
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

export function getPostV1UsersUpdateKey() {
  return ['v1', '/v1/users/update', 'POST'] as const
}

export function usePostV1UsersUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.update.post>[0]
      options?: Parameters<typeof client.v1.users.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.users.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.update.post>[0]
        options?: Parameters<typeof client.v1.users.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.update.post>[0]
            options?: Parameters<typeof client.v1.users.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersDeleteKey() {
  return ['v1', '/v1/users/delete', 'POST'] as const
}

export function usePostV1UsersDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.users.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.users.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.delete.post>[0]
      options?: Parameters<typeof client.v1.users.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.users.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.delete.post>[0]
        options?: Parameters<typeof client.v1.users.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.delete.post>[0]
            options?: Parameters<typeof client.v1.users.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UsersListAccessInfoByWorkspaceIdKey() {
  return ['v1', '/v1/users/list_access_info_by_workspace_id', 'POST'] as const
}

export function usePostV1UsersListAccessInfoByWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.users.list_access_info_by_workspace_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.list_access_info_by_workspace_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.list_access_info_by_workspace_id.post>[0]
      options?: Parameters<typeof client.v1.users.list_access_info_by_workspace_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersListAccessInfoByWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.list_access_info_by_workspace_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.list_access_info_by_workspace_id.post>[0]
        options?: Parameters<typeof client.v1.users.list_access_info_by_workspace_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.list_access_info_by_workspace_id.post>[0]
            options?: Parameters<typeof client.v1.users.list_access_info_by_workspace_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.list_access_info_by_workspace_id.post(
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

export function getPostV1UsersListByOrganizationIdKey() {
  return ['v1', '/v1/users/list_by_organization_id', 'POST'] as const
}

export function usePostV1UsersListByOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.users.list_by_organization_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.list_by_organization_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.users.list_by_organization_id.post>[0]
      options?: Parameters<typeof client.v1.users.list_by_organization_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersListByOrganizationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.list_by_organization_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.users.list_by_organization_id.post>[0]
        options?: Parameters<typeof client.v1.users.list_by_organization_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.users.list_by_organization_id.post>[0]
            options?: Parameters<typeof client.v1.users.list_by_organization_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.list_by_organization_id.post(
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

export function getPostV1UsersListInstanceAdminKey() {
  return ['v1', '/v1/users/list_instance_admin', 'POST'] as const
}

export function usePostV1UsersListInstanceAdmin<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.users.list_instance_admin.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.users.list_instance_admin.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.users.list_instance_admin.post>[0]
      options?: Parameters<typeof client.v1.users.list_instance_admin.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UsersListInstanceAdminKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.users.list_instance_admin.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.users.list_instance_admin.post>[0]
        options?: Parameters<typeof client.v1.users.list_instance_admin.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.users.list_instance_admin.post>[0]
            options?: Parameters<typeof client.v1.users.list_instance_admin.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.users.list_instance_admin.post(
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

export function getPostV1PermissionsCreateKey() {
  return ['v1', '/v1/permissions/create', 'POST'] as const
}

export function usePostV1PermissionsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.permissions.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.permissions.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.create.post>[0]
      options?: Parameters<typeof client.v1.permissions.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.permissions.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.create.post>[0]
        options?: Parameters<typeof client.v1.permissions.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.create.post>[0]
            options?: Parameters<typeof client.v1.permissions.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PermissionsGetKey() {
  return ['v1', '/v1/permissions/get', 'POST'] as const
}

export function usePostV1PermissionsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.permissions.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.permissions.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.get.post>[0]
      options?: Parameters<typeof client.v1.permissions.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.permissions.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.get.post>[0]
        options?: Parameters<typeof client.v1.permissions.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.get.post>[0]
            options?: Parameters<typeof client.v1.permissions.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PermissionsCheckKey() {
  return ['v1', '/v1/permissions/check', 'POST'] as const
}

export function usePostV1PermissionsCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.permissions.check.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.permissions.check.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.check.post>[0]
      options?: Parameters<typeof client.v1.permissions.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.permissions.check.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.check.post>[0]
        options?: Parameters<typeof client.v1.permissions.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.check.post>[0]
            options?: Parameters<typeof client.v1.permissions.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PermissionsCheckMultipleWorkspacesKey() {
  return ['v1', '/v1/permissions/check_multiple_workspaces', 'POST'] as const
}

export function usePostV1PermissionsCheckMultipleWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.permissions.check_multiple_workspaces.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.permissions.check_multiple_workspaces.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.check_multiple_workspaces.post>[0]
      options?: Parameters<typeof client.v1.permissions.check_multiple_workspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsCheckMultipleWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.permissions.check_multiple_workspaces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.check_multiple_workspaces.post>[0]
        options?: Parameters<typeof client.v1.permissions.check_multiple_workspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.check_multiple_workspaces.post>[0]
            options?: Parameters<typeof client.v1.permissions.check_multiple_workspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.check_multiple_workspaces.post(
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

export function getPostV1PermissionsUpdateKey() {
  return ['v1', '/v1/permissions/update', 'POST'] as const
}

export function usePostV1PermissionsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.permissions.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.permissions.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.update.post>[0]
      options?: Parameters<typeof client.v1.permissions.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.permissions.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.update.post>[0]
        options?: Parameters<typeof client.v1.permissions.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.update.post>[0]
            options?: Parameters<typeof client.v1.permissions.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SecretsPersistenceConfigGetKey() {
  return ['v1', '/v1/secrets_persistence_config/get', 'POST'] as const
}

export function usePostV1SecretsPersistenceConfigGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.secrets_persistence_config.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.secrets_persistence_config.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secrets_persistence_config.get.post>[0]
      options?: Parameters<typeof client.v1.secrets_persistence_config.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SecretsPersistenceConfigGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.secrets_persistence_config.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secrets_persistence_config.get.post>[0]
        options?: Parameters<typeof client.v1.secrets_persistence_config.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secrets_persistence_config.get.post>[0]
            options?: Parameters<typeof client.v1.secrets_persistence_config.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secrets_persistence_config.get.post(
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

export function getPostV1SecretsPersistenceConfigCreateOrUpdateKey() {
  return ['v1', '/v1/secrets_persistence_config/create_or_update', 'POST'] as const
}

export function usePostV1SecretsPersistenceConfigCreateOrUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.secrets_persistence_config.create_or_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.secrets_persistence_config.create_or_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secrets_persistence_config.create_or_update.post>[0]
      options?: Parameters<typeof client.v1.secrets_persistence_config.create_or_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SecretsPersistenceConfigCreateOrUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.secrets_persistence_config.create_or_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secrets_persistence_config.create_or_update.post>[0]
        options?: Parameters<typeof client.v1.secrets_persistence_config.create_or_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secrets_persistence_config.create_or_update.post>[0]
            options?: Parameters<
              typeof client.v1.secrets_persistence_config.create_or_update.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secrets_persistence_config.create_or_update.post(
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

export function getPostV1SecretStorageCreateKey() {
  return ['v1', '/v1/secret_storage/create', 'POST'] as const
}

export function usePostV1SecretStorageCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.secret_storage.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.secret_storage.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secret_storage.create.post>[0]
      options?: Parameters<typeof client.v1.secret_storage.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SecretStorageCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.secret_storage.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secret_storage.create.post>[0]
        options?: Parameters<typeof client.v1.secret_storage.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secret_storage.create.post>[0]
            options?: Parameters<typeof client.v1.secret_storage.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secret_storage.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SecretStorageListKey() {
  return ['v1', '/v1/secret_storage/list', 'POST'] as const
}

export function usePostV1SecretStorageList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.secret_storage.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.secret_storage.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secret_storage.list.post>[0]
      options?: Parameters<typeof client.v1.secret_storage.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SecretStorageListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.secret_storage.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secret_storage.list.post>[0]
        options?: Parameters<typeof client.v1.secret_storage.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secret_storage.list.post>[0]
            options?: Parameters<typeof client.v1.secret_storage.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secret_storage.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SecretStorageDeleteKey() {
  return ['v1', '/v1/secret_storage/delete', 'POST'] as const
}

export function usePostV1SecretStorageDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.secret_storage.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.secret_storage.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secret_storage.delete.post>[0]
      options?: Parameters<typeof client.v1.secret_storage.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SecretStorageDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.secret_storage.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secret_storage.delete.post>[0]
        options?: Parameters<typeof client.v1.secret_storage.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secret_storage.delete.post>[0]
            options?: Parameters<typeof client.v1.secret_storage.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secret_storage.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SecretStorageGetKey() {
  return ['v1', '/v1/secret_storage/get', 'POST'] as const
}

export function usePostV1SecretStorageGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.secret_storage.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.secret_storage.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secret_storage.get.post>[0]
      options?: Parameters<typeof client.v1.secret_storage.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SecretStorageGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.secret_storage.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secret_storage.get.post>[0]
        options?: Parameters<typeof client.v1.secret_storage.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secret_storage.get.post>[0]
            options?: Parameters<typeof client.v1.secret_storage.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secret_storage.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SecretStorageMigrateKey() {
  return ['v1', '/v1/secret_storage/migrate', 'POST'] as const
}

export function usePostV1SecretStorageMigrate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.secret_storage.migrate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.secret_storage.migrate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.secret_storage.migrate.post>[0]
      options?: Parameters<typeof client.v1.secret_storage.migrate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SecretStorageMigrateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.secret_storage.migrate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.secret_storage.migrate.post>[0]
        options?: Parameters<typeof client.v1.secret_storage.migrate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.secret_storage.migrate.post>[0]
            options?: Parameters<typeof client.v1.secret_storage.migrate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.secret_storage.migrate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PermissionsDeleteKey() {
  return ['v1', '/v1/permissions/delete', 'POST'] as const
}

export function usePostV1PermissionsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.permissions.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.permissions.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.delete.post>[0]
      options?: Parameters<typeof client.v1.permissions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.permissions.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.delete.post>[0]
        options?: Parameters<typeof client.v1.permissions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.delete.post>[0]
            options?: Parameters<typeof client.v1.permissions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PermissionsDeleteUserFromWorkspaceKey() {
  return ['v1', '/v1/permissions/delete_user_from_workspace', 'POST'] as const
}

export function usePostV1PermissionsDeleteUserFromWorkspace<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.permissions.delete_user_from_workspace.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.permissions.delete_user_from_workspace.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.delete_user_from_workspace.post>[0]
      options?: Parameters<typeof client.v1.permissions.delete_user_from_workspace.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsDeleteUserFromWorkspaceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.permissions.delete_user_from_workspace.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.delete_user_from_workspace.post>[0]
        options?: Parameters<typeof client.v1.permissions.delete_user_from_workspace.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.delete_user_from_workspace.post>[0]
            options?: Parameters<typeof client.v1.permissions.delete_user_from_workspace.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.delete_user_from_workspace.post(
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

export function getPostV1PermissionsListByUserKey() {
  return ['v1', '/v1/permissions/list_by_user', 'POST'] as const
}

export function usePostV1PermissionsListByUser<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.permissions.list_by_user.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.permissions.list_by_user.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.permissions.list_by_user.post>[0]
      options?: Parameters<typeof client.v1.permissions.list_by_user.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PermissionsListByUserKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.permissions.list_by_user.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.permissions.list_by_user.post>[0]
        options?: Parameters<typeof client.v1.permissions.list_by_user.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.permissions.list_by_user.post>[0]
            options?: Parameters<typeof client.v1.permissions.list_by_user.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.permissions.list_by_user.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1HealthKey() {
  return ['v1', '/v1/health'] as const
}

export function useGetV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1OpenapiKey() {
  return ['v1', '/v1/openapi'] as const
}

export function useGetV1Openapi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Openapi<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.openapi.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.openapi.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1OpenapiKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.openapi.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.openapi.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AttemptCreateNewAttemptNumberKey() {
  return ['v1', '/v1/attempt/create_new_attempt_number', 'POST'] as const
}

export function usePostV1AttemptCreateNewAttemptNumber<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.create_new_attempt_number.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.create_new_attempt_number.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.create_new_attempt_number.post>[0]
      options?: Parameters<typeof client.v1.attempt.create_new_attempt_number.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptCreateNewAttemptNumberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.create_new_attempt_number.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.create_new_attempt_number.post>[0]
        options?: Parameters<typeof client.v1.attempt.create_new_attempt_number.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.create_new_attempt_number.post>[0]
            options?: Parameters<typeof client.v1.attempt.create_new_attempt_number.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.create_new_attempt_number.post(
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

export function getPostV1AttemptSaveStreamMetadataKey() {
  return ['v1', '/v1/attempt/save_stream_metadata', 'POST'] as const
}

export function usePostV1AttemptSaveStreamMetadata<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.save_stream_metadata.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.save_stream_metadata.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.save_stream_metadata.post>[0]
      options?: Parameters<typeof client.v1.attempt.save_stream_metadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptSaveStreamMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.save_stream_metadata.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.save_stream_metadata.post>[0]
        options?: Parameters<typeof client.v1.attempt.save_stream_metadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.save_stream_metadata.post>[0]
            options?: Parameters<typeof client.v1.attempt.save_stream_metadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.save_stream_metadata.post(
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

export function getPostV1AttemptSaveStatsKey() {
  return ['v1', '/v1/attempt/save_stats', 'POST'] as const
}

export function usePostV1AttemptSaveStats<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
      options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptSaveStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.save_stats.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
        options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.save_stats.post>[0]
            options?: Parameters<typeof client.v1.attempt.save_stats.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.save_stats.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AttemptSaveSyncConfigKey() {
  return ['v1', '/v1/attempt/save_sync_config', 'POST'] as const
}

export function usePostV1AttemptSaveSyncConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
      options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptSaveSyncConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.save_sync_config.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
        options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.save_sync_config.post>[0]
            options?: Parameters<typeof client.v1.attempt.save_sync_config.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.save_sync_config.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AttemptFailKey() {
  return ['v1', '/v1/attempt/fail', 'POST'] as const
}

export function usePostV1AttemptFail<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attempt.fail.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.attempt.fail.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.fail.post>[0]
      options?: Parameters<typeof client.v1.attempt.fail.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptFailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.attempt.fail.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.fail.post>[0]
        options?: Parameters<typeof client.v1.attempt.fail.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.fail.post>[0]
            options?: Parameters<typeof client.v1.attempt.fail.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.fail.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AttemptGetCombinedStatsKey() {
  return ['v1', '/v1/attempt/get_combined_stats', 'POST'] as const
}

export function usePostV1AttemptGetCombinedStats<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.attempt.get_combined_stats.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.get_combined_stats.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.get_combined_stats.post>[0]
      options?: Parameters<typeof client.v1.attempt.get_combined_stats.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptGetCombinedStatsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.get_combined_stats.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.get_combined_stats.post>[0]
        options?: Parameters<typeof client.v1.attempt.get_combined_stats.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.get_combined_stats.post>[0]
            options?: Parameters<typeof client.v1.attempt.get_combined_stats.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.get_combined_stats.post(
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

export function getPostV1AttemptGetForJobKey() {
  return ['v1', '/v1/attempt/get_for_job', 'POST'] as const
}

export function usePostV1AttemptGetForJob<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.attempt.get_for_job.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.attempt.get_for_job.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.attempt.get_for_job.post>[0]
      options?: Parameters<typeof client.v1.attempt.get_for_job.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AttemptGetForJobKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.attempt.get_for_job.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.attempt.get_for_job.post>[0]
        options?: Parameters<typeof client.v1.attempt.get_for_job.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.attempt.get_for_job.post>[0]
            options?: Parameters<typeof client.v1.attempt.get_for_job.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.attempt.get_for_job.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StreamStatusesListKey() {
  return ['v1', '/v1/stream_statuses/list', 'POST'] as const
}

export function usePostV1StreamStatusesList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.stream_statuses.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.stream_statuses.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.stream_statuses.list.post>[0]
      options?: Parameters<typeof client.v1.stream_statuses.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StreamStatusesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.stream_statuses.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.stream_statuses.list.post>[0]
        options?: Parameters<typeof client.v1.stream_statuses.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.stream_statuses.list.post>[0]
            options?: Parameters<typeof client.v1.stream_statuses.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stream_statuses.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StreamStatusesLatestPerRunStateKey() {
  return ['v1', '/v1/stream_statuses/latest_per_run_state', 'POST'] as const
}

export function usePostV1StreamStatusesLatestPerRunState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.stream_statuses.latest_per_run_state.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.stream_statuses.latest_per_run_state.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.stream_statuses.latest_per_run_state.post>[0]
      options?: Parameters<typeof client.v1.stream_statuses.latest_per_run_state.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StreamStatusesLatestPerRunStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.stream_statuses.latest_per_run_state.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.stream_statuses.latest_per_run_state.post>[0]
        options?: Parameters<typeof client.v1.stream_statuses.latest_per_run_state.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.stream_statuses.latest_per_run_state.post>[0]
            options?: Parameters<typeof client.v1.stream_statuses.latest_per_run_state.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stream_statuses.latest_per_run_state.post(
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

export function getPostV1StreamStatusesCreateKey() {
  return ['v1', '/v1/stream_statuses/create', 'POST'] as const
}

export function usePostV1StreamStatusesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.stream_statuses.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.stream_statuses.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.stream_statuses.create.post>[0]
      options?: Parameters<typeof client.v1.stream_statuses.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StreamStatusesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.stream_statuses.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.stream_statuses.create.post>[0]
        options?: Parameters<typeof client.v1.stream_statuses.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.stream_statuses.create.post>[0]
            options?: Parameters<typeof client.v1.stream_statuses.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stream_statuses.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1StreamStatusesUpdateKey() {
  return ['v1', '/v1/stream_statuses/update', 'POST'] as const
}

export function usePostV1StreamStatusesUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.stream_statuses.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.stream_statuses.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.stream_statuses.update.post>[0]
      options?: Parameters<typeof client.v1.stream_statuses.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1StreamStatusesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.stream_statuses.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.stream_statuses.update.post>[0]
        options?: Parameters<typeof client.v1.stream_statuses.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.stream_statuses.update.post>[0]
            options?: Parameters<typeof client.v1.stream_statuses.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.stream_statuses.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1InstanceConfigurationKey() {
  return ['v1', '/v1/instance_configuration'] as const
}

export function useGetV1InstanceConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.instance_configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.instance_configuration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.instance_configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InstanceConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v1.instance_configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.instance_configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InstanceConfiguration<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.instance_configuration.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.instance_configuration.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.instance_configuration.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InstanceConfigurationKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v1.instance_configuration.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.instance_configuration.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1InstanceConfigurationSetupKey() {
  return ['v1', '/v1/instance_configuration/setup', 'POST'] as const
}

export function usePostV1InstanceConfigurationSetup<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.instance_configuration.setup.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.instance_configuration.setup.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.instance_configuration.setup.post>[0]
      options?: Parameters<typeof client.v1.instance_configuration.setup.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InstanceConfigurationSetupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.instance_configuration.setup.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.instance_configuration.setup.post>[0]
        options?: Parameters<typeof client.v1.instance_configuration.setup.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.instance_configuration.setup.post>[0]
            options?: Parameters<typeof client.v1.instance_configuration.setup.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.instance_configuration.setup.post(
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

export function getPostV1JobsRetryStatesCreateOrUpdateKey() {
  return ['v1', '/v1/jobs/retry_states/create_or_update', 'POST'] as const
}

export function usePostV1JobsRetryStatesCreateOrUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.retry_states.create_or_update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.retry_states.create_or_update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.retry_states.create_or_update.post>[0]
      options?: Parameters<typeof client.v1.jobs.retry_states.create_or_update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsRetryStatesCreateOrUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.retry_states.create_or_update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.retry_states.create_or_update.post>[0]
        options?: Parameters<typeof client.v1.jobs.retry_states.create_or_update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.retry_states.create_or_update.post>[0]
            options?: Parameters<typeof client.v1.jobs.retry_states.create_or_update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.retry_states.create_or_update.post(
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

export function getPostV1JobsRetryStatesGetKey() {
  return ['v1', '/v1/jobs/retry_states/get', 'POST'] as const
}

export function usePostV1JobsRetryStatesGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.jobs.retry_states.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.retry_states.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.retry_states.get.post>[0]
      options?: Parameters<typeof client.v1.jobs.retry_states.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsRetryStatesGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.retry_states.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.retry_states.get.post>[0]
        options?: Parameters<typeof client.v1.jobs.retry_states.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.retry_states.get.post>[0]
            options?: Parameters<typeof client.v1.jobs.retry_states.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.retry_states.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1JobsDidPreviousJobSucceedKey() {
  return ['v1', '/v1/jobs/did_previous_job_succeed', 'POST'] as const
}

export function usePostV1JobsDidPreviousJobSucceed<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.did_previous_job_succeed.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.did_previous_job_succeed.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.did_previous_job_succeed.post>[0]
      options?: Parameters<typeof client.v1.jobs.did_previous_job_succeed.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsDidPreviousJobSucceedKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.did_previous_job_succeed.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.did_previous_job_succeed.post>[0]
        options?: Parameters<typeof client.v1.jobs.did_previous_job_succeed.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.did_previous_job_succeed.post>[0]
            options?: Parameters<typeof client.v1.jobs.did_previous_job_succeed.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.did_previous_job_succeed.post(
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

export function getPostV1JobsPersistCancellationKey() {
  return ['v1', '/v1/jobs/persist_cancellation', 'POST'] as const
}

export function usePostV1JobsPersistCancellation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.jobs.persist_cancellation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.jobs.persist_cancellation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.jobs.persist_cancellation.post>[0]
      options?: Parameters<typeof client.v1.jobs.persist_cancellation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1JobsPersistCancellationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.jobs.persist_cancellation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.jobs.persist_cancellation.post>[0]
        options?: Parameters<typeof client.v1.jobs.persist_cancellation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.jobs.persist_cancellation.post>[0]
            options?: Parameters<typeof client.v1.jobs.persist_cancellation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.jobs.persist_cancellation.post(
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

export function getPostV1BillingCustomerPortalKey() {
  return ['v1', '/v1/billing/customer_portal', 'POST'] as const
}

export function usePostV1BillingCustomerPortal<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.customer_portal.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.customer_portal.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.customer_portal.post>[0]
      options?: Parameters<typeof client.v1.billing.customer_portal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingCustomerPortalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.customer_portal.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.customer_portal.post>[0]
        options?: Parameters<typeof client.v1.billing.customer_portal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.customer_portal.post>[0]
            options?: Parameters<typeof client.v1.billing.customer_portal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.customer_portal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingBackfillUsageKey() {
  return ['v1', '/v1/billing/backfill_usage', 'POST'] as const
}

export function usePostV1BillingBackfillUsage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.backfill_usage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.backfill_usage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.backfill_usage.post>[0]
      options?: Parameters<typeof client.v1.billing.backfill_usage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingBackfillUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.backfill_usage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.backfill_usage.post>[0]
        options?: Parameters<typeof client.v1.billing.backfill_usage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.backfill_usage.post>[0]
            options?: Parameters<typeof client.v1.billing.backfill_usage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.backfill_usage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingHandleWebhookKey() {
  return ['v1', '/v1/billing/handle_webhook', 'POST'] as const
}

export function usePostV1BillingHandleWebhook<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.handle_webhook.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.handle_webhook.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.handle_webhook.post>[0]
      options?: Parameters<typeof client.v1.billing.handle_webhook.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingHandleWebhookKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.handle_webhook.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.handle_webhook.post>[0]
        options?: Parameters<typeof client.v1.billing.handle_webhook.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.handle_webhook.post>[0]
            options?: Parameters<typeof client.v1.billing.handle_webhook.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.handle_webhook.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingListInvoicesKey() {
  return ['v1', '/v1/billing/list_invoices', 'POST'] as const
}

export function usePostV1BillingListInvoices<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.list_invoices.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.list_invoices.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.list_invoices.post>[0]
      options?: Parameters<typeof client.v1.billing.list_invoices.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingListInvoicesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.list_invoices.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.list_invoices.post>[0]
        options?: Parameters<typeof client.v1.billing.list_invoices.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.list_invoices.post>[0]
            options?: Parameters<typeof client.v1.billing.list_invoices.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.list_invoices.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingPaymentInformationKey() {
  return ['v1', '/v1/billing/payment_information', 'POST'] as const
}

export function usePostV1BillingPaymentInformation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.payment_information.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.payment_information.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.payment_information.post>[0]
      options?: Parameters<typeof client.v1.billing.payment_information.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingPaymentInformationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.payment_information.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.payment_information.post>[0]
        options?: Parameters<typeof client.v1.billing.payment_information.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.payment_information.post>[0]
            options?: Parameters<typeof client.v1.billing.payment_information.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.payment_information.post(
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

export function getPostV1BillingSubscriptionInfoKey() {
  return ['v1', '/v1/billing/subscription_info', 'POST'] as const
}

export function usePostV1BillingSubscriptionInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.subscription_info.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.subscription_info.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.subscription_info.post>[0]
      options?: Parameters<typeof client.v1.billing.subscription_info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingSubscriptionInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.subscription_info.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.subscription_info.post>[0]
        options?: Parameters<typeof client.v1.billing.subscription_info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.subscription_info.post>[0]
            options?: Parameters<typeof client.v1.billing.subscription_info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.subscription_info.post(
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

export function getPostV1BillingTrialStatusKey() {
  return ['v1', '/v1/billing/trial_status', 'POST'] as const
}

export function usePostV1BillingTrialStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.billing.trial_status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.trial_status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.trial_status.post>[0]
      options?: Parameters<typeof client.v1.billing.trial_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingTrialStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.trial_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.trial_status.post>[0]
        options?: Parameters<typeof client.v1.billing.trial_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.trial_status.post>[0]
            options?: Parameters<typeof client.v1.billing.trial_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.trial_status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1BillingCancelSubscriptionKey() {
  return ['v1', '/v1/billing/cancel_subscription', 'POST'] as const
}

export function usePostV1BillingCancelSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.cancel_subscription.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.cancel_subscription.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.cancel_subscription.post>[0]
      options?: Parameters<typeof client.v1.billing.cancel_subscription.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingCancelSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.cancel_subscription.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.cancel_subscription.post>[0]
        options?: Parameters<typeof client.v1.billing.cancel_subscription.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.cancel_subscription.post>[0]
            options?: Parameters<typeof client.v1.billing.cancel_subscription.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.cancel_subscription.post(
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

export function getPostV1BillingUnscheduleCancelSubscriptionKey() {
  return ['v1', '/v1/billing/unschedule_cancel_subscription', 'POST'] as const
}

export function usePostV1BillingUnscheduleCancelSubscription<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.unschedule_cancel_subscription.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.unschedule_cancel_subscription.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.unschedule_cancel_subscription.post>[0]
      options?: Parameters<typeof client.v1.billing.unschedule_cancel_subscription.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingUnscheduleCancelSubscriptionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.unschedule_cancel_subscription.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.unschedule_cancel_subscription.post>[0]
        options?: Parameters<typeof client.v1.billing.unschedule_cancel_subscription.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.unschedule_cancel_subscription.post>[0]
            options?: Parameters<typeof client.v1.billing.unschedule_cancel_subscription.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.unschedule_cancel_subscription.post(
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

export function getPostV1BillingUnschedulePlanChangeKey() {
  return ['v1', '/v1/billing/unschedule_plan_change', 'POST'] as const
}

export function usePostV1BillingUnschedulePlanChange<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.unschedule_plan_change.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.unschedule_plan_change.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.unschedule_plan_change.post>[0]
      options?: Parameters<typeof client.v1.billing.unschedule_plan_change.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingUnschedulePlanChangeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.unschedule_plan_change.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.unschedule_plan_change.post>[0]
        options?: Parameters<typeof client.v1.billing.unschedule_plan_change.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.unschedule_plan_change.post>[0]
            options?: Parameters<typeof client.v1.billing.unschedule_plan_change.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.unschedule_plan_change.post(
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

export function getPostV1BillingDisableDelinquentWorkspacesKey() {
  return ['v1', '/v1/billing/disable_delinquent_workspaces', 'POST'] as const
}

export function usePostV1BillingDisableDelinquentWorkspaces<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.disable_delinquent_workspaces.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.disable_delinquent_workspaces.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.billing.disable_delinquent_workspaces.post>[0]
      options?: Parameters<typeof client.v1.billing.disable_delinquent_workspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingDisableDelinquentWorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.disable_delinquent_workspaces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.billing.disable_delinquent_workspaces.post>[0]
        options?: Parameters<typeof client.v1.billing.disable_delinquent_workspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.billing.disable_delinquent_workspaces.post>[0]
            options?: Parameters<typeof client.v1.billing.disable_delinquent_workspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.disable_delinquent_workspaces.post(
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

export function getPostV1BillingNotificationSettingsGetKey() {
  return ['v1', '/v1/billing/notification_settings/get', 'POST'] as const
}

export function usePostV1BillingNotificationSettingsGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.notification_settings.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.notification_settings.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.notification_settings.get.post>[0]
      options?: Parameters<typeof client.v1.billing.notification_settings.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingNotificationSettingsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.notification_settings.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.notification_settings.get.post>[0]
        options?: Parameters<typeof client.v1.billing.notification_settings.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.notification_settings.get.post>[0]
            options?: Parameters<typeof client.v1.billing.notification_settings.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.notification_settings.get.post(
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

export function getPostV1BillingNotificationSettingsUpdateKey() {
  return ['v1', '/v1/billing/notification_settings/update', 'POST'] as const
}

export function usePostV1BillingNotificationSettingsUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.billing.notification_settings.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.billing.notification_settings.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.billing.notification_settings.update.post>[0]
      options?: Parameters<typeof client.v1.billing.notification_settings.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1BillingNotificationSettingsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.billing.notification_settings.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.billing.notification_settings.update.post>[0]
        options?: Parameters<typeof client.v1.billing.notification_settings.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.billing.notification_settings.update.post>[0]
            options?: Parameters<typeof client.v1.billing.notification_settings.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.billing.notification_settings.update.post(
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

export function getGetV1OrganizationPaymentConfigOrganizationIdKey(
  params: Parameters<typeof client.v1.organization_payment_config>[0],
) {
  return ['v1', '/v1/organization_payment_config/{organizationId}', params] as const
}

export function useGetV1OrganizationPaymentConfigOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organization_payment_config>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organization_payment_config>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organization_payment_config>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organization_payment_config>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationPaymentConfigOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organization_payment_config>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organization_payment_config(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationPaymentConfigOrganizationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.organization_payment_config>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organization_payment_config>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organization_payment_config>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.organization_payment_config>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationPaymentConfigOrganizationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.organization_payment_config>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organization_payment_config(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1OrganizationPaymentConfigKey() {
  return ['v1', '/v1/organization_payment_config', 'POST'] as const
}

export function usePostV1OrganizationPaymentConfig<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organization_payment_config.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organization_payment_config.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organization_payment_config.post>[0]
      options?: Parameters<typeof client.v1.organization_payment_config.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationPaymentConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organization_payment_config.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organization_payment_config.post>[0]
        options?: Parameters<typeof client.v1.organization_payment_config.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organization_payment_config.post>[0]
            options?: Parameters<typeof client.v1.organization_payment_config.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organization_payment_config.post(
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

export function getPostV1OrganizationPaymentConfigOrganizationIdEndGracePeriodKey() {
  return [
    'v1',
    '/v1/organization_payment_config/{organizationId}/end_grace_period',
    'POST',
  ] as const
}

export function usePostV1OrganizationPaymentConfigOrganizationIdEndGracePeriod<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organization_payment_config>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationPaymentConfigOrganizationIdEndGracePeriodKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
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
              ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.organization_payment_config>['end_grace_period']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .organization_payment_config(params)
          .end_grace_period.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsGetKey() {
  return ['v1', '/v1/organizations/get', 'POST'] as const
}

export function usePostV1OrganizationsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.organizations.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.get.post>[0]
      options?: Parameters<typeof client.v1.organizations.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.get.post>[0]
        options?: Parameters<typeof client.v1.organizations.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.get.post>[0]
            options?: Parameters<typeof client.v1.organizations.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsGetSemanticSearchEnablementKey() {
  return ['v1', '/v1/organizations/get_semantic_search_enablement', 'POST'] as const
}

export function usePostV1OrganizationsGetSemanticSearchEnablement<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.organizations.get_semantic_search_enablement.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.get_semantic_search_enablement.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.get_semantic_search_enablement.post>[0]
      options?: Parameters<typeof client.v1.organizations.get_semantic_search_enablement.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsGetSemanticSearchEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.get_semantic_search_enablement.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.get_semantic_search_enablement.post>[0]
        options?: Parameters<typeof client.v1.organizations.get_semantic_search_enablement.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.get_semantic_search_enablement.post>[0]
            options?: Parameters<
              typeof client.v1.organizations.get_semantic_search_enablement.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.get_semantic_search_enablement.post(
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

export function getPostV1OrganizationsUpdateSemanticSearchEnablementKey() {
  return ['v1', '/v1/organizations/update_semantic_search_enablement', 'POST'] as const
}

export function usePostV1OrganizationsUpdateSemanticSearchEnablement<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.organizations.update_semantic_search_enablement.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.update_semantic_search_enablement.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.update_semantic_search_enablement.post>[0]
      options?: Parameters<typeof client.v1.organizations.update_semantic_search_enablement.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsUpdateSemanticSearchEnablementKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.update_semantic_search_enablement.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.update_semantic_search_enablement.post>[0]
        options?: Parameters<
          typeof client.v1.organizations.update_semantic_search_enablement.post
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
              typeof client.v1.organizations.update_semantic_search_enablement.post
            >[0]
            options?: Parameters<
              typeof client.v1.organizations.update_semantic_search_enablement.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.organizations.update_semantic_search_enablement.post(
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

export function getPostV1OrganizationsOnboardingUpdateKey() {
  return ['v1', '/v1/organizations/onboarding/update', 'POST'] as const
}

export function usePostV1OrganizationsOnboardingUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organizations.onboarding.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.onboarding.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.onboarding.update.post>[0]
      options?: Parameters<typeof client.v1.organizations.onboarding.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOnboardingUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.onboarding.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.onboarding.update.post>[0]
        options?: Parameters<typeof client.v1.organizations.onboarding.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.onboarding.update.post>[0]
            options?: Parameters<typeof client.v1.organizations.onboarding.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.onboarding.update.post(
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

export function getPostV1OrganizationsOnboardingSendMobileHandoffEmailKey() {
  return ['v1', '/v1/organizations/onboarding/send_mobile_handoff_email', 'POST'] as const
}

export function usePostV1OrganizationsOnboardingSendMobileHandoffEmail<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post>[0]
      options?: Parameters<
        typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsOnboardingSendMobileHandoffEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post
        >[0]
        options?: Parameters<
          typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post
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
              typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post
            >[0]
            options?: Parameters<
              typeof client.v1.organizations.onboarding.send_mobile_handoff_email.post
            >[1]
          }
        },
      ) => {
        const { data, error } =
          await client.v1.organizations.onboarding.send_mobile_handoff_email.post(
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

export function getPostV1OrganizationsCreateKey() {
  return ['v1', '/v1/organizations/create', 'POST'] as const
}

export function usePostV1OrganizationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.create.post>[0]
      options?: Parameters<typeof client.v1.organizations.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.create.post>[0]
        options?: Parameters<typeof client.v1.organizations.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.create.post>[0]
            options?: Parameters<typeof client.v1.organizations.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsUpdateKey() {
  return ['v1', '/v1/organizations/update', 'POST'] as const
}

export function usePostV1OrganizationsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.update.post>[0]
      options?: Parameters<typeof client.v1.organizations.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.update.post>[0]
        options?: Parameters<typeof client.v1.organizations.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.update.post>[0]
            options?: Parameters<typeof client.v1.organizations.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsAgenticStatusKey() {
  return ['v1', '/v1/organizations/agentic_status', 'POST'] as const
}

export function usePostV1OrganizationsAgenticStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organizations.agentic_status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.agentic_status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.agentic_status.post>[0]
      options?: Parameters<typeof client.v1.organizations.agentic_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsAgenticStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.agentic_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.agentic_status.post>[0]
        options?: Parameters<typeof client.v1.organizations.agentic_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.agentic_status.post>[0]
            options?: Parameters<typeof client.v1.organizations.agentic_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.agentic_status.post(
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

export function getPostV1OrganizationsDeleteKey() {
  return ['v1', '/v1/organizations/delete', 'POST'] as const
}

export function usePostV1OrganizationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.organizations.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.delete.post>[0]
      options?: Parameters<typeof client.v1.organizations.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.delete.post>[0]
        options?: Parameters<typeof client.v1.organizations.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.delete.post>[0]
            options?: Parameters<typeof client.v1.organizations.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsListByUserIdKey() {
  return ['v1', '/v1/organizations/list_by_user_id', 'POST'] as const
}

export function usePostV1OrganizationsListByUserId<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organizations.list_by_user_id.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.list_by_user_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.list_by_user_id.post>[0]
      options?: Parameters<typeof client.v1.organizations.list_by_user_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsListByUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.list_by_user_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.list_by_user_id.post>[0]
        options?: Parameters<typeof client.v1.organizations.list_by_user_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.list_by_user_id.post>[0]
            options?: Parameters<typeof client.v1.organizations.list_by_user_id.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.list_by_user_id.post(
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

export function getPostV1OrganizationsGetUsageKey() {
  return ['v1', '/v1/organizations/get_usage', 'POST'] as const
}

export function usePostV1OrganizationsGetUsage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organizations.get_usage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.get_usage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.get_usage.post>[0]
      options?: Parameters<typeof client.v1.organizations.get_usage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsGetUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.get_usage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.get_usage.post>[0]
        options?: Parameters<typeof client.v1.organizations.get_usage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.get_usage.post>[0]
            options?: Parameters<typeof client.v1.organizations.get_usage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.get_usage.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1OrganizationsGetDataWorkerUsageKey() {
  return ['v1', '/v1/organizations/get_data_worker_usage', 'POST'] as const
}

export function usePostV1OrganizationsGetDataWorkerUsage<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organizations.get_data_worker_usage.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.get_data_worker_usage.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.get_data_worker_usage.post>[0]
      options?: Parameters<typeof client.v1.organizations.get_data_worker_usage.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsGetDataWorkerUsageKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.get_data_worker_usage.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.get_data_worker_usage.post>[0]
        options?: Parameters<typeof client.v1.organizations.get_data_worker_usage.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.get_data_worker_usage.post>[0]
            options?: Parameters<typeof client.v1.organizations.get_data_worker_usage.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.get_data_worker_usage.post(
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

export function getPostV1OrganizationsListSummariesKey() {
  return ['v1', '/v1/organizations/list_summaries', 'POST'] as const
}

export function usePostV1OrganizationsListSummaries<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organizations.list_summaries.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.list_summaries.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.list_summaries.post>[0]
      options?: Parameters<typeof client.v1.organizations.list_summaries.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsListSummariesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.list_summaries.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.list_summaries.post>[0]
        options?: Parameters<typeof client.v1.organizations.list_summaries.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.list_summaries.post>[0]
            options?: Parameters<typeof client.v1.organizations.list_summaries.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.list_summaries.post(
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

export function getPostV1OrganizationsGetOrganizationInfoKey() {
  return ['v1', '/v1/organizations/get_organization_info', 'POST'] as const
}

export function usePostV1OrganizationsGetOrganizationInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.organizations.get_organization_info.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.organizations.get_organization_info.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.organizations.get_organization_info.post>[0]
      options?: Parameters<typeof client.v1.organizations.get_organization_info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1OrganizationsGetOrganizationInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.organizations.get_organization_info.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.organizations.get_organization_info.post>[0]
        options?: Parameters<typeof client.v1.organizations.get_organization_info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.organizations.get_organization_info.post>[0]
            options?: Parameters<typeof client.v1.organizations.get_organization_info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.organizations.get_organization_info.post(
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

export function getPostV1GroupsListKey() {
  return ['v1', '/v1/groups/list', 'POST'] as const
}

export function usePostV1GroupsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.groups.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.list.post>[0]
      options?: Parameters<typeof client.v1.groups.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.groups.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.list.post>[0]
        options?: Parameters<typeof client.v1.groups.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.list.post>[0]
            options?: Parameters<typeof client.v1.groups.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupsGetKey() {
  return ['v1', '/v1/groups/get', 'POST'] as const
}

export function usePostV1GroupsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.groups.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.get.post>[0]
      options?: Parameters<typeof client.v1.groups.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.groups.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.get.post>[0]
        options?: Parameters<typeof client.v1.groups.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.get.post>[0]
            options?: Parameters<typeof client.v1.groups.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupsCreateKey() {
  return ['v1', '/v1/groups/create', 'POST'] as const
}

export function usePostV1GroupsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.groups.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.create.post>[0]
      options?: Parameters<typeof client.v1.groups.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.groups.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.create.post>[0]
        options?: Parameters<typeof client.v1.groups.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.create.post>[0]
            options?: Parameters<typeof client.v1.groups.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupsUpdateKey() {
  return ['v1', '/v1/groups/update', 'POST'] as const
}

export function usePostV1GroupsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.groups.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.update.post>[0]
      options?: Parameters<typeof client.v1.groups.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.groups.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.update.post>[0]
        options?: Parameters<typeof client.v1.groups.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.update.post>[0]
            options?: Parameters<typeof client.v1.groups.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupsDeleteKey() {
  return ['v1', '/v1/groups/delete', 'POST'] as const
}

export function usePostV1GroupsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.groups.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.delete.post>[0]
      options?: Parameters<typeof client.v1.groups.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.groups.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.delete.post>[0]
        options?: Parameters<typeof client.v1.groups.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.delete.post>[0]
            options?: Parameters<typeof client.v1.groups.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupsListMembersKey() {
  return ['v1', '/v1/groups/list_members', 'POST'] as const
}

export function usePostV1GroupsListMembers<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.list_members.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.groups.list_members.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.list_members.post>[0]
      options?: Parameters<typeof client.v1.groups.list_members.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsListMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.groups.list_members.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.list_members.post>[0]
        options?: Parameters<typeof client.v1.groups.list_members.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.list_members.post>[0]
            options?: Parameters<typeof client.v1.groups.list_members.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.list_members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupsAddMemberKey() {
  return ['v1', '/v1/groups/add_member', 'POST'] as const
}

export function usePostV1GroupsAddMember<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.add_member.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.groups.add_member.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.add_member.post>[0]
      options?: Parameters<typeof client.v1.groups.add_member.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsAddMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.groups.add_member.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.add_member.post>[0]
        options?: Parameters<typeof client.v1.groups.add_member.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.add_member.post>[0]
            options?: Parameters<typeof client.v1.groups.add_member.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.add_member.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupsRemoveMemberKey() {
  return ['v1', '/v1/groups/remove_member', 'POST'] as const
}

export function usePostV1GroupsRemoveMember<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.groups.remove_member.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.groups.remove_member.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.groups.remove_member.post>[0]
      options?: Parameters<typeof client.v1.groups.remove_member.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupsRemoveMemberKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.groups.remove_member.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.groups.remove_member.post>[0]
        options?: Parameters<typeof client.v1.groups.remove_member.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.groups.remove_member.post>[0]
            options?: Parameters<typeof client.v1.groups.remove_member.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.groups.remove_member.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupPermissionsListKey() {
  return ['v1', '/v1/group_permissions/list', 'POST'] as const
}

export function usePostV1GroupPermissionsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.group_permissions.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.group_permissions.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.group_permissions.list.post>[0]
      options?: Parameters<typeof client.v1.group_permissions.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupPermissionsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.group_permissions.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.group_permissions.list.post>[0]
        options?: Parameters<typeof client.v1.group_permissions.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.group_permissions.list.post>[0]
            options?: Parameters<typeof client.v1.group_permissions.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.group_permissions.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupPermissionsCreateKey() {
  return ['v1', '/v1/group_permissions/create', 'POST'] as const
}

export function usePostV1GroupPermissionsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.group_permissions.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.group_permissions.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.group_permissions.create.post>[0]
      options?: Parameters<typeof client.v1.group_permissions.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupPermissionsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.group_permissions.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.group_permissions.create.post>[0]
        options?: Parameters<typeof client.v1.group_permissions.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.group_permissions.create.post>[0]
            options?: Parameters<typeof client.v1.group_permissions.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.group_permissions.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1GroupPermissionsDeleteKey() {
  return ['v1', '/v1/group_permissions/delete', 'POST'] as const
}

export function usePostV1GroupPermissionsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.group_permissions.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.group_permissions.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.group_permissions.delete.post>[0]
      options?: Parameters<typeof client.v1.group_permissions.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1GroupPermissionsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.group_permissions.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.group_permissions.delete.post>[0]
        options?: Parameters<typeof client.v1.group_permissions.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.group_permissions.delete.post>[0]
            options?: Parameters<typeof client.v1.group_permissions.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.group_permissions.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainVerificationsListPendingKey() {
  return ['v1', '/v1/domain_verifications/list_pending', 'POST'] as const
}

export function usePostV1DomainVerificationsListPending<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain_verifications.list_pending.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain_verifications.list_pending.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.domain_verifications.list_pending.post>[0]
      options?: Parameters<typeof client.v1.domain_verifications.list_pending.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainVerificationsListPendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domain_verifications.list_pending.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.domain_verifications.list_pending.post>[0]
        options?: Parameters<typeof client.v1.domain_verifications.list_pending.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.domain_verifications.list_pending.post>[0]
            options?: Parameters<typeof client.v1.domain_verifications.list_pending.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain_verifications.list_pending.post(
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

export function getPostV1DomainVerificationsCheckKey() {
  return ['v1', '/v1/domain_verifications/check', 'POST'] as const
}

export function usePostV1DomainVerificationsCheck<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain_verifications.check.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain_verifications.check.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domain_verifications.check.post>[0]
      options?: Parameters<typeof client.v1.domain_verifications.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainVerificationsCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domain_verifications.check.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domain_verifications.check.post>[0]
        options?: Parameters<typeof client.v1.domain_verifications.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domain_verifications.check.post>[0]
            options?: Parameters<typeof client.v1.domain_verifications.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain_verifications.check.post(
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

export function getPostV1DeploymentMetadataKey() {
  return ['v1', '/v1/deployment/metadata', 'POST'] as const
}

export function usePostV1DeploymentMetadata<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.deployment.metadata.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.deployment.metadata.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.deployment.metadata.post>[0]
      options?: Parameters<typeof client.v1.deployment.metadata.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DeploymentMetadataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.deployment.metadata.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.deployment.metadata.post>[0]
        options?: Parameters<typeof client.v1.deployment.metadata.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.deployment.metadata.post>[0]
            options?: Parameters<typeof client.v1.deployment.metadata.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.deployment.metadata.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApplicationsListKey() {
  return ['v1', '/v1/applications/list', 'POST'] as const
}

export function usePostV1ApplicationsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.applications.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.applications.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.applications.list.post>[0]
      options?: Parameters<typeof client.v1.applications.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApplicationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.applications.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.applications.list.post>[0]
        options?: Parameters<typeof client.v1.applications.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.applications.list.post>[0]
            options?: Parameters<typeof client.v1.applications.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.applications.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApplicationsDeleteKey() {
  return ['v1', '/v1/applications/delete', 'POST'] as const
}

export function usePostV1ApplicationsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.applications.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.applications.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.applications.delete.post>[0]
      options?: Parameters<typeof client.v1.applications.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApplicationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.applications.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.applications.delete.post>[0]
        options?: Parameters<typeof client.v1.applications.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.applications.delete.post>[0]
            options?: Parameters<typeof client.v1.applications.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.applications.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApplicationsCreateKey() {
  return ['v1', '/v1/applications/create', 'POST'] as const
}

export function usePostV1ApplicationsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.applications.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.applications.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.applications.create.post>[0]
      options?: Parameters<typeof client.v1.applications.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApplicationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.applications.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.applications.create.post>[0]
        options?: Parameters<typeof client.v1.applications.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.applications.create.post>[0]
            options?: Parameters<typeof client.v1.applications.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.applications.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ApplicationsTokenKey() {
  return ['v1', '/v1/applications/token', 'POST'] as const
}

export function usePostV1ApplicationsToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.applications.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.applications.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.applications.token.post>[0]
      options?: Parameters<typeof client.v1.applications.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ApplicationsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.applications.token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.applications.token.post>[0]
        options?: Parameters<typeof client.v1.applications.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.applications.token.post>[0]
            options?: Parameters<typeof client.v1.applications.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.applications.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ScopedConfigurationListKey() {
  return ['v1', '/v1/scoped_configuration/list', 'POST'] as const
}

export function usePostV1ScopedConfigurationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scoped_configuration.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scoped_configuration.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scoped_configuration.list.post>[0]
      options?: Parameters<typeof client.v1.scoped_configuration.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScopedConfigurationListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scoped_configuration.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scoped_configuration.list.post>[0]
        options?: Parameters<typeof client.v1.scoped_configuration.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scoped_configuration.list.post>[0]
            options?: Parameters<typeof client.v1.scoped_configuration.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scoped_configuration.list.post(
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

export function getPostV1ScopedConfigurationGetContextKey() {
  return ['v1', '/v1/scoped_configuration/get_context', 'POST'] as const
}

export function usePostV1ScopedConfigurationGetContext<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scoped_configuration.get_context.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scoped_configuration.get_context.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scoped_configuration.get_context.post>[0]
      options?: Parameters<typeof client.v1.scoped_configuration.get_context.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScopedConfigurationGetContextKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scoped_configuration.get_context.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scoped_configuration.get_context.post>[0]
        options?: Parameters<typeof client.v1.scoped_configuration.get_context.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scoped_configuration.get_context.post>[0]
            options?: Parameters<typeof client.v1.scoped_configuration.get_context.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scoped_configuration.get_context.post(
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

export function getPostV1ScopedConfigurationCreateKey() {
  return ['v1', '/v1/scoped_configuration/create', 'POST'] as const
}

export function usePostV1ScopedConfigurationCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scoped_configuration.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scoped_configuration.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scoped_configuration.create.post>[0]
      options?: Parameters<typeof client.v1.scoped_configuration.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScopedConfigurationCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scoped_configuration.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scoped_configuration.create.post>[0]
        options?: Parameters<typeof client.v1.scoped_configuration.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scoped_configuration.create.post>[0]
            options?: Parameters<typeof client.v1.scoped_configuration.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scoped_configuration.create.post(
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

export function getPostV1ScopedConfigurationGetKey() {
  return ['v1', '/v1/scoped_configuration/get', 'POST'] as const
}

export function usePostV1ScopedConfigurationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scoped_configuration.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scoped_configuration.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scoped_configuration.get.post>[0]
      options?: Parameters<typeof client.v1.scoped_configuration.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScopedConfigurationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scoped_configuration.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scoped_configuration.get.post>[0]
        options?: Parameters<typeof client.v1.scoped_configuration.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scoped_configuration.get.post>[0]
            options?: Parameters<typeof client.v1.scoped_configuration.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scoped_configuration.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ScopedConfigurationUpdateKey() {
  return ['v1', '/v1/scoped_configuration/update', 'POST'] as const
}

export function usePostV1ScopedConfigurationUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scoped_configuration.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scoped_configuration.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scoped_configuration.update.post>[0]
      options?: Parameters<typeof client.v1.scoped_configuration.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScopedConfigurationUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scoped_configuration.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scoped_configuration.update.post>[0]
        options?: Parameters<typeof client.v1.scoped_configuration.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scoped_configuration.update.post>[0]
            options?: Parameters<typeof client.v1.scoped_configuration.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scoped_configuration.update.post(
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

export function getPostV1ScopedConfigurationDeleteKey() {
  return ['v1', '/v1/scoped_configuration/delete', 'POST'] as const
}

export function usePostV1ScopedConfigurationDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scoped_configuration.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scoped_configuration.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scoped_configuration.delete.post>[0]
      options?: Parameters<typeof client.v1.scoped_configuration.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScopedConfigurationDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scoped_configuration.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scoped_configuration.delete.post>[0]
        options?: Parameters<typeof client.v1.scoped_configuration.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scoped_configuration.delete.post>[0]
            options?: Parameters<typeof client.v1.scoped_configuration.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scoped_configuration.delete.post(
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

export function getPostV1ConnectorRolloutListKey() {
  return ['v1', '/v1/connector_rollout/list', 'POST'] as const
}

export function usePostV1ConnectorRolloutList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.list.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.list.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.list.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorRolloutListByActorDefinitionIdKey() {
  return ['v1', '/v1/connector_rollout/list_by_actor_definition_id', 'POST'] as const
}

export function usePostV1ConnectorRolloutListByActorDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutListByActorDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.list_by_actor_definition_id.post>[0]
            options?: Parameters<
              typeof client.v1.connector_rollout.list_by_actor_definition_id.post
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.list_by_actor_definition_id.post(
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

export function getPostV1ConnectorRolloutListAllKey() {
  return ['v1', '/v1/connector_rollout/list_all', 'POST'] as const
}

export function usePostV1ConnectorRolloutListAll<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.list_all.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.list_all.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.connector_rollout.list_all.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.list_all.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutListAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.list_all.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.connector_rollout.list_all.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.list_all.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.connector_rollout.list_all.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.list_all.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.list_all.post(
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

export function getPostV1ConnectorRolloutGetKey() {
  return ['v1', '/v1/connector_rollout/get', 'POST'] as const
}

export function usePostV1ConnectorRolloutGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.connector_rollout.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.get.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.get.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.get.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorRolloutGetActorSyncInfoKey() {
  return ['v1', '/v1/connector_rollout/get_actor_sync_info', 'POST'] as const
}

export function usePostV1ConnectorRolloutGetActorSyncInfo<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.get_actor_sync_info.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.get_actor_sync_info.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.get_actor_sync_info.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.get_actor_sync_info.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutGetActorSyncInfoKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.get_actor_sync_info.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.get_actor_sync_info.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.get_actor_sync_info.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.get_actor_sync_info.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.get_actor_sync_info.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.get_actor_sync_info.post(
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

export function getPostV1ConnectorRolloutStartKey() {
  return ['v1', '/v1/connector_rollout/start', 'POST'] as const
}

export function usePostV1ConnectorRolloutStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.start.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.start.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.start.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.start.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.start.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.start.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.start.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ConnectorRolloutRolloutKey() {
  return ['v1', '/v1/connector_rollout/rollout', 'POST'] as const
}

export function usePostV1ConnectorRolloutRollout<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.rollout.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.rollout.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.rollout.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.rollout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutRolloutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.rollout.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.rollout.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.rollout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.rollout.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.rollout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.rollout.post(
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

export function getPostV1ConnectorRolloutUpdateStateKey() {
  return ['v1', '/v1/connector_rollout/update_state', 'POST'] as const
}

export function usePostV1ConnectorRolloutUpdateState<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.update_state.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.update_state.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.update_state.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.update_state.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutUpdateStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.update_state.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.update_state.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.update_state.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.update_state.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.update_state.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.update_state.post(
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

export function getPostV1ConnectorRolloutFinalizeKey() {
  return ['v1', '/v1/connector_rollout/finalize', 'POST'] as const
}

export function usePostV1ConnectorRolloutFinalize<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.finalize.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.finalize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.finalize.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.finalize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutFinalizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.finalize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.finalize.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.finalize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.finalize.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.finalize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.finalize.post(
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

export function getPostV1ConnectorRolloutManualStartKey() {
  return ['v1', '/v1/connector_rollout/manual_start', 'POST'] as const
}

export function usePostV1ConnectorRolloutManualStart<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.manual_start.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.manual_start.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.manual_start.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.manual_start.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutManualStartKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.manual_start.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.manual_start.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.manual_start.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.manual_start.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.manual_start.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.manual_start.post(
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

export function getPostV1ConnectorRolloutManualRolloutKey() {
  return ['v1', '/v1/connector_rollout/manual_rollout', 'POST'] as const
}

export function usePostV1ConnectorRolloutManualRollout<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.manual_rollout.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.manual_rollout.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.manual_rollout.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.manual_rollout.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutManualRolloutKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.manual_rollout.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.manual_rollout.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.manual_rollout.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.manual_rollout.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.manual_rollout.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.manual_rollout.post(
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

export function getPostV1ConnectorRolloutManualFinalizeKey() {
  return ['v1', '/v1/connector_rollout/manual_finalize', 'POST'] as const
}

export function usePostV1ConnectorRolloutManualFinalize<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.manual_finalize.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.manual_finalize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.manual_finalize.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.manual_finalize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutManualFinalizeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.manual_finalize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.manual_finalize.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.manual_finalize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.manual_finalize.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.manual_finalize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.manual_finalize.post(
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

export function getPostV1ConnectorRolloutManualPauseKey() {
  return ['v1', '/v1/connector_rollout/manual_pause', 'POST'] as const
}

export function usePostV1ConnectorRolloutManualPause<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.connector_rollout.manual_pause.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.connector_rollout.manual_pause.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.connector_rollout.manual_pause.post>[0]
      options?: Parameters<typeof client.v1.connector_rollout.manual_pause.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ConnectorRolloutManualPauseKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.connector_rollout.manual_pause.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.connector_rollout.manual_pause.post>[0]
        options?: Parameters<typeof client.v1.connector_rollout.manual_pause.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.connector_rollout.manual_pause.post>[0]
            options?: Parameters<typeof client.v1.connector_rollout.manual_pause.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.connector_rollout.manual_pause.post(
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

export function getPostV1EntitlementsIsEntitledKey() {
  return ['v1', '/v1/entitlements/is_entitled', 'POST'] as const
}

export function usePostV1EntitlementsIsEntitled<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.entitlements.is_entitled.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.entitlements.is_entitled.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.entitlements.is_entitled.post>[0]
      options?: Parameters<typeof client.v1.entitlements.is_entitled.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EntitlementsIsEntitledKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.entitlements.is_entitled.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.entitlements.is_entitled.post>[0]
        options?: Parameters<typeof client.v1.entitlements.is_entitled.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.entitlements.is_entitled.post>[0]
            options?: Parameters<typeof client.v1.entitlements.is_entitled.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.entitlements.is_entitled.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EntitlementsGetEntitlementsKey() {
  return ['v1', '/v1/entitlements/get_entitlements', 'POST'] as const
}

export function usePostV1EntitlementsGetEntitlements<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.entitlements.get_entitlements.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.entitlements.get_entitlements.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.entitlements.get_entitlements.post>[0]
      options?: Parameters<typeof client.v1.entitlements.get_entitlements.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EntitlementsGetEntitlementsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.entitlements.get_entitlements.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.entitlements.get_entitlements.post>[0]
        options?: Parameters<typeof client.v1.entitlements.get_entitlements.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.entitlements.get_entitlements.post>[0]
            options?: Parameters<typeof client.v1.entitlements.get_entitlements.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.entitlements.get_entitlements.post(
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

export function getPostV1EntitlementsListPlansKey() {
  return ['v1', '/v1/entitlements/list_plans', 'POST'] as const
}

export function usePostV1EntitlementsListPlans<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.entitlements.list_plans.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.entitlements.list_plans.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.v1.entitlements.list_plans.post>[0]
      options?: Parameters<typeof client.v1.entitlements.list_plans.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EntitlementsListPlansKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.entitlements.list_plans.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.v1.entitlements.list_plans.post>[0]
        options?: Parameters<typeof client.v1.entitlements.list_plans.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.v1.entitlements.list_plans.post>[0]
            options?: Parameters<typeof client.v1.entitlements.list_plans.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.entitlements.list_plans.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1EntitlementsUpdatePlanKey() {
  return ['v1', '/v1/entitlements/update_plan', 'POST'] as const
}

export function usePostV1EntitlementsUpdatePlan<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.entitlements.update_plan.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.entitlements.update_plan.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.entitlements.update_plan.post>[0]
      options?: Parameters<typeof client.v1.entitlements.update_plan.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1EntitlementsUpdatePlanKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.entitlements.update_plan.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.entitlements.update_plan.post>[0]
        options?: Parameters<typeof client.v1.entitlements.update_plan.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.entitlements.update_plan.post>[0]
            options?: Parameters<typeof client.v1.entitlements.update_plan.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.entitlements.update_plan.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UserInvitationsCreateKey() {
  return ['v1', '/v1/user_invitations/create', 'POST'] as const
}

export function usePostV1UserInvitationsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.user_invitations.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.user_invitations.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.user_invitations.create.post>[0]
      options?: Parameters<typeof client.v1.user_invitations.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserInvitationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.user_invitations.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.user_invitations.create.post>[0]
        options?: Parameters<typeof client.v1.user_invitations.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.user_invitations.create.post>[0]
            options?: Parameters<typeof client.v1.user_invitations.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user_invitations.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1UserInvitationsByCodeInviteCodeKey(
  params: Parameters<typeof client.v1.user_invitations.by_code>[0],
) {
  return ['v1', '/v1/user_invitations/by_code/{inviteCode}', params] as const
}

export function useGetV1UserInvitationsByCodeInviteCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.user_invitations.by_code>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.user_invitations.by_code>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.user_invitations.by_code>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.user_invitations.by_code>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsByCodeInviteCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.user_invitations.by_code>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user_invitations.by_code(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1UserInvitationsByCodeInviteCode<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.user_invitations.by_code>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.user_invitations.by_code>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.user_invitations.by_code>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.user_invitations.by_code>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1UserInvitationsByCodeInviteCodeKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.user_invitations.by_code>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.user_invitations.by_code(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1UserInvitationsListPendingKey() {
  return ['v1', '/v1/user_invitations/list_pending', 'POST'] as const
}

export function usePostV1UserInvitationsListPending<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.user_invitations.list_pending.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.user_invitations.list_pending.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.user_invitations.list_pending.post>[0]
      options?: Parameters<typeof client.v1.user_invitations.list_pending.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserInvitationsListPendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.user_invitations.list_pending.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.user_invitations.list_pending.post>[0]
        options?: Parameters<typeof client.v1.user_invitations.list_pending.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.user_invitations.list_pending.post>[0]
            options?: Parameters<typeof client.v1.user_invitations.list_pending.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user_invitations.list_pending.post(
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

export function getPostV1UserInvitationsAcceptKey() {
  return ['v1', '/v1/user_invitations/accept', 'POST'] as const
}

export function usePostV1UserInvitationsAccept<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.user_invitations.accept.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.user_invitations.accept.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.user_invitations.accept.post>[0]
      options?: Parameters<typeof client.v1.user_invitations.accept.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserInvitationsAcceptKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.user_invitations.accept.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.user_invitations.accept.post>[0]
        options?: Parameters<typeof client.v1.user_invitations.accept.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.user_invitations.accept.post>[0]
            options?: Parameters<typeof client.v1.user_invitations.accept.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user_invitations.accept.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UserInvitationsDeclineKey() {
  return ['v1', '/v1/user_invitations/decline', 'POST'] as const
}

export function usePostV1UserInvitationsDecline<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.user_invitations.decline.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.user_invitations.decline.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.user_invitations.decline.post>[0]
      options?: Parameters<typeof client.v1.user_invitations.decline.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserInvitationsDeclineKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.user_invitations.decline.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.user_invitations.decline.post>[0]
        options?: Parameters<typeof client.v1.user_invitations.decline.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.user_invitations.decline.post>[0]
            options?: Parameters<typeof client.v1.user_invitations.decline.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user_invitations.decline.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1UserInvitationsCancelKey() {
  return ['v1', '/v1/user_invitations/cancel', 'POST'] as const
}

export function usePostV1UserInvitationsCancel<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.user_invitations.cancel.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.user_invitations.cancel.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.user_invitations.cancel.post>[0]
      options?: Parameters<typeof client.v1.user_invitations.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1UserInvitationsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.user_invitations.cancel.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.user_invitations.cancel.post>[0]
        options?: Parameters<typeof client.v1.user_invitations.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.user_invitations.cancel.post>[0]
            options?: Parameters<typeof client.v1.user_invitations.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.user_invitations.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TagsListKey() {
  return ['v1', '/v1/tags/list', 'POST'] as const
}

export function usePostV1TagsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tags.list.post>[0]
      options?: Parameters<typeof client.v1.tags.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tags.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tags.list.post>[0]
        options?: Parameters<typeof client.v1.tags.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tags.list.post>[0]
            options?: Parameters<typeof client.v1.tags.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TagsUpdateKey() {
  return ['v1', '/v1/tags/update', 'POST'] as const
}

export function usePostV1TagsUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tags.update.post>[0]
      options?: Parameters<typeof client.v1.tags.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tags.update.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tags.update.post>[0]
        options?: Parameters<typeof client.v1.tags.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tags.update.post>[0]
            options?: Parameters<typeof client.v1.tags.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TagsDeleteKey() {
  return ['v1', '/v1/tags/delete', 'POST'] as const
}

export function usePostV1TagsDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tags.delete.post>[0]
      options?: Parameters<typeof client.v1.tags.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tags.delete.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tags.delete.post>[0]
        options?: Parameters<typeof client.v1.tags.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tags.delete.post>[0]
            options?: Parameters<typeof client.v1.tags.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TagsCreateKey() {
  return ['v1', '/v1/tags/create', 'POST'] as const
}

export function usePostV1TagsCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.tags.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.tags.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.tags.create.post>[0]
      options?: Parameters<typeof client.v1.tags.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.tags.create.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.tags.create.post>[0]
        options?: Parameters<typeof client.v1.tags.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.tags.create.post>[0]
            options?: Parameters<typeof client.v1.tags.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DiagnosticToolGenerateReportKey() {
  return ['v1', '/v1/diagnostic_tool/generate_report', 'POST'] as const
}

export function usePostV1DiagnosticToolGenerateReport<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.diagnostic_tool.generate_report.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.diagnostic_tool.generate_report.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.diagnostic_tool.generate_report.post>[0]
      options?: Parameters<typeof client.v1.diagnostic_tool.generate_report.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DiagnosticToolGenerateReportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.diagnostic_tool.generate_report.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.diagnostic_tool.generate_report.post>[0]
        options?: Parameters<typeof client.v1.diagnostic_tool.generate_report.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.diagnostic_tool.generate_report.post>[0]
            options?: Parameters<typeof client.v1.diagnostic_tool.generate_report.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.diagnostic_tool.generate_report.post(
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

export function getPostV1SignalKey() {
  return ['v1', '/v1/signal', 'POST'] as const
}

export function usePostV1Signal<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.signal.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.signal.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.signal.post>[0]
      options?: Parameters<typeof client.v1.signal.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SignalKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.signal.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.signal.post>[0]
        options?: Parameters<typeof client.v1.signal.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.signal.post>[0]
            options?: Parameters<typeof client.v1.signal.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.signal.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CatalogsDiffKey() {
  return ['v1', '/v1/catalogs/diff', 'POST'] as const
}

export function usePostV1CatalogsDiff<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.catalogs.diff.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.catalogs.diff.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.catalogs.diff.post>[0]
      options?: Parameters<typeof client.v1.catalogs.diff.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CatalogsDiffKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.catalogs.diff.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.catalogs.diff.post>[0]
        options?: Parameters<typeof client.v1.catalogs.diff.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.catalogs.diff.post>[0]
            options?: Parameters<typeof client.v1.catalogs.diff.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.catalogs.diff.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsRunCheckKey() {
  return ['v1', '/v1/commands/run/check', 'POST'] as const
}

export function usePostV1CommandsRunCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.run.check.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.run.check.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.run.check.post>[0]
      options?: Parameters<typeof client.v1.commands.run.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsRunCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.run.check.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.run.check.post>[0]
        options?: Parameters<typeof client.v1.commands.run.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.run.check.post>[0]
            options?: Parameters<typeof client.v1.commands.run.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.run.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsRunDiscoverKey() {
  return ['v1', '/v1/commands/run/discover', 'POST'] as const
}

export function usePostV1CommandsRunDiscover<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.run.discover.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.run.discover.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.run.discover.post>[0]
      options?: Parameters<typeof client.v1.commands.run.discover.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsRunDiscoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.run.discover.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.run.discover.post>[0]
        options?: Parameters<typeof client.v1.commands.run.discover.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.run.discover.post>[0]
            options?: Parameters<typeof client.v1.commands.run.discover.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.run.discover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsRunConnectKey() {
  return ['v1', '/v1/commands/run/connect', 'POST'] as const
}

export function usePostV1CommandsRunConnect<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.run.connect.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.run.connect.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.run.connect.post>[0]
      options?: Parameters<typeof client.v1.commands.run.connect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsRunConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.run.connect.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.run.connect.post>[0]
        options?: Parameters<typeof client.v1.commands.run.connect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.run.connect.post>[0]
            options?: Parameters<typeof client.v1.commands.run.connect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.run.connect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsRunReplicateKey() {
  return ['v1', '/v1/commands/run/replicate', 'POST'] as const
}

export function usePostV1CommandsRunReplicate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.run.replicate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.run.replicate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.run.replicate.post>[0]
      options?: Parameters<typeof client.v1.commands.run.replicate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsRunReplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.run.replicate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.run.replicate.post>[0]
        options?: Parameters<typeof client.v1.commands.run.replicate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.run.replicate.post>[0]
            options?: Parameters<typeof client.v1.commands.run.replicate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.run.replicate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsRunSpecKey() {
  return ['v1', '/v1/commands/run/spec', 'POST'] as const
}

export function usePostV1CommandsRunSpec<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.run.spec.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.run.spec.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.run.spec.post>[0]
      options?: Parameters<typeof client.v1.commands.run.spec.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsRunSpecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.run.spec.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.run.spec.post>[0]
        options?: Parameters<typeof client.v1.commands.run.spec.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.run.spec.post>[0]
            options?: Parameters<typeof client.v1.commands.run.spec.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.run.spec.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsOutputCheckKey() {
  return ['v1', '/v1/commands/output/check', 'POST'] as const
}

export function usePostV1CommandsOutputCheck<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.output.check.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.output.check.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.output.check.post>[0]
      options?: Parameters<typeof client.v1.commands.output.check.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsOutputCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.output.check.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.output.check.post>[0]
        options?: Parameters<typeof client.v1.commands.output.check.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.output.check.post>[0]
            options?: Parameters<typeof client.v1.commands.output.check.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.output.check.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsOutputConnectKey() {
  return ['v1', '/v1/commands/output/connect', 'POST'] as const
}

export function usePostV1CommandsOutputConnect<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.output.connect.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.output.connect.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.output.connect.post>[0]
      options?: Parameters<typeof client.v1.commands.output.connect.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsOutputConnectKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.output.connect.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.output.connect.post>[0]
        options?: Parameters<typeof client.v1.commands.output.connect.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.output.connect.post>[0]
            options?: Parameters<typeof client.v1.commands.output.connect.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.output.connect.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsOutputDiscoverKey() {
  return ['v1', '/v1/commands/output/discover', 'POST'] as const
}

export function usePostV1CommandsOutputDiscover<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.output.discover.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.output.discover.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.output.discover.post>[0]
      options?: Parameters<typeof client.v1.commands.output.discover.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsOutputDiscoverKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.output.discover.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.output.discover.post>[0]
        options?: Parameters<typeof client.v1.commands.output.discover.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.output.discover.post>[0]
            options?: Parameters<typeof client.v1.commands.output.discover.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.output.discover.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsOutputReplicateKey() {
  return ['v1', '/v1/commands/output/replicate', 'POST'] as const
}

export function usePostV1CommandsOutputReplicate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.commands.output.replicate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.output.replicate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.output.replicate.post>[0]
      options?: Parameters<typeof client.v1.commands.output.replicate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsOutputReplicateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.output.replicate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.output.replicate.post>[0]
        options?: Parameters<typeof client.v1.commands.output.replicate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.output.replicate.post>[0]
            options?: Parameters<typeof client.v1.commands.output.replicate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.output.replicate.post(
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

export function getPostV1CommandsOutputSpecKey() {
  return ['v1', '/v1/commands/output/spec', 'POST'] as const
}

export function usePostV1CommandsOutputSpec<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.output.spec.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.commands.output.spec.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.output.spec.post>[0]
      options?: Parameters<typeof client.v1.commands.output.spec.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsOutputSpecKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.commands.output.spec.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.output.spec.post>[0]
        options?: Parameters<typeof client.v1.commands.output.spec.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.output.spec.post>[0]
            options?: Parameters<typeof client.v1.commands.output.spec.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.output.spec.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsStatusKey() {
  return ['v1', '/v1/commands/status', 'POST'] as const
}

export function usePostV1CommandsStatus<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.status.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.status.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.status.post>[0]
      options?: Parameters<typeof client.v1.commands.status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.commands.status.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.status.post>[0]
        options?: Parameters<typeof client.v1.commands.status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.status.post>[0]
            options?: Parameters<typeof client.v1.commands.status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.status.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsGetKey() {
  return ['v1', '/v1/commands/get', 'POST'] as const
}

export function usePostV1CommandsGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.get.post>[0]
      options?: Parameters<typeof client.v1.commands.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.commands.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.get.post>[0]
        options?: Parameters<typeof client.v1.commands.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.get.post>[0]
            options?: Parameters<typeof client.v1.commands.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1CommandsCancelKey() {
  return ['v1', '/v1/commands/cancel', 'POST'] as const
}

export function usePostV1CommandsCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.commands.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.commands.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.commands.cancel.post>[0]
      options?: Parameters<typeof client.v1.commands.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1CommandsCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.commands.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.commands.cancel.post>[0]
        options?: Parameters<typeof client.v1.commands.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.commands.cancel.post>[0]
            options?: Parameters<typeof client.v1.commands.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.commands.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1WorkloadOutputWriteKey() {
  return ['v1', '/v1/workload_output/write', 'POST'] as const
}

export function usePostV1WorkloadOutputWrite<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.workload_output.write.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.workload_output.write.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.workload_output.write.post>[0]
      options?: Parameters<typeof client.v1.workload_output.write.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1WorkloadOutputWriteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.workload_output.write.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.workload_output.write.post>[0]
        options?: Parameters<typeof client.v1.workload_output.write.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.workload_output.write.post>[0]
            options?: Parameters<typeof client.v1.workload_output.write.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.workload_output.write.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplaneGroupCreateKey() {
  return ['v1', '/v1/dataplane_group/create', 'POST'] as const
}

export function usePostV1DataplaneGroupCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.dataplane_group.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.dataplane_group.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplane_group.create.post>[0]
      options?: Parameters<typeof client.v1.dataplane_group.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplaneGroupCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplane_group.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplane_group.create.post>[0]
        options?: Parameters<typeof client.v1.dataplane_group.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplane_group.create.post>[0]
            options?: Parameters<typeof client.v1.dataplane_group.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplane_group.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplaneGroupUpdateKey() {
  return ['v1', '/v1/dataplane_group/update', 'POST'] as const
}

export function usePostV1DataplaneGroupUpdate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.dataplane_group.update.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.dataplane_group.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplane_group.update.post>[0]
      options?: Parameters<typeof client.v1.dataplane_group.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplaneGroupUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplane_group.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplane_group.update.post>[0]
        options?: Parameters<typeof client.v1.dataplane_group.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplane_group.update.post>[0]
            options?: Parameters<typeof client.v1.dataplane_group.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplane_group.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplaneGroupDeleteKey() {
  return ['v1', '/v1/dataplane_group/delete', 'POST'] as const
}

export function usePostV1DataplaneGroupDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.dataplane_group.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.dataplane_group.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplane_group.delete.post>[0]
      options?: Parameters<typeof client.v1.dataplane_group.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplaneGroupDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplane_group.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplane_group.delete.post>[0]
        options?: Parameters<typeof client.v1.dataplane_group.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplane_group.delete.post>[0]
            options?: Parameters<typeof client.v1.dataplane_group.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplane_group.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplaneGroupListKey() {
  return ['v1', '/v1/dataplane_group/list', 'POST'] as const
}

export function usePostV1DataplaneGroupList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplane_group.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.dataplane_group.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplane_group.list.post>[0]
      options?: Parameters<typeof client.v1.dataplane_group.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplaneGroupListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplane_group.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplane_group.list.post>[0]
        options?: Parameters<typeof client.v1.dataplane_group.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplane_group.list.post>[0]
            options?: Parameters<typeof client.v1.dataplane_group.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplane_group.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataWorkerAllocationListKey() {
  return ['v1', '/v1/data_worker_allocation/list', 'POST'] as const
}

export function usePostV1DataWorkerAllocationList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.data_worker_allocation.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.data_worker_allocation.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.data_worker_allocation.list.post>[0]
      options?: Parameters<typeof client.v1.data_worker_allocation.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataWorkerAllocationListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.data_worker_allocation.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.data_worker_allocation.list.post>[0]
        options?: Parameters<typeof client.v1.data_worker_allocation.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.data_worker_allocation.list.post>[0]
            options?: Parameters<typeof client.v1.data_worker_allocation.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.data_worker_allocation.list.post(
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

export function getPostV1DataWorkerAllocationGetKey() {
  return ['v1', '/v1/data_worker_allocation/get', 'POST'] as const
}

export function usePostV1DataWorkerAllocationGet<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.data_worker_allocation.get.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.data_worker_allocation.get.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.data_worker_allocation.get.post>[0]
      options?: Parameters<typeof client.v1.data_worker_allocation.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataWorkerAllocationGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.data_worker_allocation.get.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.data_worker_allocation.get.post>[0]
        options?: Parameters<typeof client.v1.data_worker_allocation.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.data_worker_allocation.get.post>[0]
            options?: Parameters<typeof client.v1.data_worker_allocation.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.data_worker_allocation.get.post(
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

export function getPostV1DataWorkerAllocationReallocateKey() {
  return ['v1', '/v1/data_worker_allocation/reallocate', 'POST'] as const
}

export function usePostV1DataWorkerAllocationReallocate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.data_worker_allocation.reallocate.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.data_worker_allocation.reallocate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.data_worker_allocation.reallocate.post>[0]
      options?: Parameters<typeof client.v1.data_worker_allocation.reallocate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataWorkerAllocationReallocateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.data_worker_allocation.reallocate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.data_worker_allocation.reallocate.post>[0]
        options?: Parameters<typeof client.v1.data_worker_allocation.reallocate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.data_worker_allocation.reallocate.post>[0]
            options?: Parameters<typeof client.v1.data_worker_allocation.reallocate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.data_worker_allocation.reallocate.post(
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

export function getPostV1DataWorkerAllocationAddCapacityKey() {
  return ['v1', '/v1/data_worker_allocation/add_capacity', 'POST'] as const
}

export function usePostV1DataWorkerAllocationAddCapacity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.data_worker_allocation.add_capacity.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.data_worker_allocation.add_capacity.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.data_worker_allocation.add_capacity.post>[0]
      options?: Parameters<typeof client.v1.data_worker_allocation.add_capacity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataWorkerAllocationAddCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.data_worker_allocation.add_capacity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.data_worker_allocation.add_capacity.post>[0]
        options?: Parameters<typeof client.v1.data_worker_allocation.add_capacity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.data_worker_allocation.add_capacity.post>[0]
            options?: Parameters<typeof client.v1.data_worker_allocation.add_capacity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.data_worker_allocation.add_capacity.post(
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

export function getPostV1DataWorkerAllocationRemoveCapacityKey() {
  return ['v1', '/v1/data_worker_allocation/remove_capacity', 'POST'] as const
}

export function usePostV1DataWorkerAllocationRemoveCapacity<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.data_worker_allocation.remove_capacity.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.data_worker_allocation.remove_capacity.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.data_worker_allocation.remove_capacity.post>[0]
      options?: Parameters<typeof client.v1.data_worker_allocation.remove_capacity.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataWorkerAllocationRemoveCapacityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.data_worker_allocation.remove_capacity.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.data_worker_allocation.remove_capacity.post>[0]
        options?: Parameters<typeof client.v1.data_worker_allocation.remove_capacity.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.data_worker_allocation.remove_capacity.post>[0]
            options?: Parameters<typeof client.v1.data_worker_allocation.remove_capacity.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.data_worker_allocation.remove_capacity.post(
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

export function getPostV1DataplanesCreateKey() {
  return ['v1', '/v1/dataplanes/create', 'POST'] as const
}

export function usePostV1DataplanesCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataplanes.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.create.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplanes.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.create.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.create.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplanesUpdateKey() {
  return ['v1', '/v1/dataplanes/update', 'POST'] as const
}

export function usePostV1DataplanesUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataplanes.update.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.update.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplanes.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.update.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.update.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplanesDeleteKey() {
  return ['v1', '/v1/dataplanes/delete', 'POST'] as const
}

export function usePostV1DataplanesDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataplanes.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.delete.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplanes.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.delete.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.delete.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplanesListKey() {
  return ['v1', '/v1/dataplanes/list', 'POST'] as const
}

export function usePostV1DataplanesList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataplanes.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.list.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.dataplanes.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.list.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.list.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplanesTokenKey() {
  return ['v1', '/v1/dataplanes/token', 'POST'] as const
}

export function usePostV1DataplanesToken<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.token.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataplanes.token.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.token.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.dataplanes.token.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.token.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.token.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplanesHeartbeatKey() {
  return ['v1', '/v1/dataplanes/heartbeat', 'POST'] as const
}

export function usePostV1DataplanesHeartbeat<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.heartbeat.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.dataplanes.heartbeat.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.heartbeat.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.heartbeat.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesHeartbeatKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplanes.heartbeat.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.heartbeat.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.heartbeat.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.heartbeat.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.heartbeat.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.heartbeat.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplanesSecretStoragesListKey() {
  return ['v1', '/v1/dataplanes/secret_storages/list', 'POST'] as const
}

export function usePostV1DataplanesSecretStoragesList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.dataplanes.secret_storages.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.dataplanes.secret_storages.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.secret_storages.list.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.secret_storages.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesSecretStoragesListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplanes.secret_storages.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.secret_storages.list.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.secret_storages.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.secret_storages.list.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.secret_storages.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.secret_storages.list.post(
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

export function getPostV1DataplanesHealthKey() {
  return ['v1', '/v1/dataplanes/health', 'POST'] as const
}

export function usePostV1DataplanesHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.health.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.dataplanes.health.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.health.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.health.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesHealthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplanes.health.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.health.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.health.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.health.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.health.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.health.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DataplanesInitializeKey() {
  return ['v1', '/v1/dataplanes/initialize', 'POST'] as const
}

export function usePostV1DataplanesInitialize<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.dataplanes.initialize.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.dataplanes.initialize.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.dataplanes.initialize.post>[0]
      options?: Parameters<typeof client.v1.dataplanes.initialize.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DataplanesInitializeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.dataplanes.initialize.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.dataplanes.initialize.post>[0]
        options?: Parameters<typeof client.v1.dataplanes.initialize.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.dataplanes.initialize.post>[0]
            options?: Parameters<typeof client.v1.dataplanes.initialize.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.dataplanes.initialize.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SsoConfigGetKey() {
  return ['v1', '/v1/sso_config/get', 'POST'] as const
}

export function usePostV1SsoConfigGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sso_config.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sso_config.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sso_config.get.post>[0]
      options?: Parameters<typeof client.v1.sso_config.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SsoConfigGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.sso_config.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sso_config.get.post>[0]
        options?: Parameters<typeof client.v1.sso_config.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sso_config.get.post>[0]
            options?: Parameters<typeof client.v1.sso_config.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sso_config.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SsoConfigCreateKey() {
  return ['v1', '/v1/sso_config/create', 'POST'] as const
}

export function usePostV1SsoConfigCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sso_config.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sso_config.create.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sso_config.create.post>[0]
      options?: Parameters<typeof client.v1.sso_config.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SsoConfigCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sso_config.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sso_config.create.post>[0]
        options?: Parameters<typeof client.v1.sso_config.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sso_config.create.post>[0]
            options?: Parameters<typeof client.v1.sso_config.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sso_config.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SsoConfigDeleteKey() {
  return ['v1', '/v1/sso_config/delete', 'POST'] as const
}

export function usePostV1SsoConfigDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sso_config.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.sso_config.delete.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sso_config.delete.post>[0]
      options?: Parameters<typeof client.v1.sso_config.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SsoConfigDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sso_config.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sso_config.delete.post>[0]
        options?: Parameters<typeof client.v1.sso_config.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sso_config.delete.post>[0]
            options?: Parameters<typeof client.v1.sso_config.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sso_config.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SsoConfigUpdateCredentialsKey() {
  return ['v1', '/v1/sso_config/update_credentials', 'POST'] as const
}

export function usePostV1SsoConfigUpdateCredentials<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sso_config.update_credentials.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sso_config.update_credentials.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sso_config.update_credentials.post>[0]
      options?: Parameters<typeof client.v1.sso_config.update_credentials.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SsoConfigUpdateCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sso_config.update_credentials.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sso_config.update_credentials.post>[0]
        options?: Parameters<typeof client.v1.sso_config.update_credentials.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sso_config.update_credentials.post>[0]
            options?: Parameters<typeof client.v1.sso_config.update_credentials.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sso_config.update_credentials.post(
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

export function getPostV1SsoConfigActivateKey() {
  return ['v1', '/v1/sso_config/activate', 'POST'] as const
}

export function usePostV1SsoConfigActivate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.sso_config.activate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sso_config.activate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sso_config.activate.post>[0]
      options?: Parameters<typeof client.v1.sso_config.activate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SsoConfigActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sso_config.activate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sso_config.activate.post>[0]
        options?: Parameters<typeof client.v1.sso_config.activate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sso_config.activate.post>[0]
            options?: Parameters<typeof client.v1.sso_config.activate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sso_config.activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1SsoConfigValidateTokenKey() {
  return ['v1', '/v1/sso_config/validate_token', 'POST'] as const
}

export function usePostV1SsoConfigValidateToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.sso_config.validate_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.sso_config.validate_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.sso_config.validate_token.post>[0]
      options?: Parameters<typeof client.v1.sso_config.validate_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1SsoConfigValidateTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.sso_config.validate_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.sso_config.validate_token.post>[0]
        options?: Parameters<typeof client.v1.sso_config.validate_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.sso_config.validate_token.post>[0]
            options?: Parameters<typeof client.v1.sso_config.validate_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.sso_config.validate_token.post(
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

export function getPostV1ScimConfigGetKey() {
  return ['v1', '/v1/scim_config/get', 'POST'] as const
}

export function usePostV1ScimConfigGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.scim_config.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.scim_config.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scim_config.get.post>[0]
      options?: Parameters<typeof client.v1.scim_config.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScimConfigGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.scim_config.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scim_config.get.post>[0]
        options?: Parameters<typeof client.v1.scim_config.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scim_config.get.post>[0]
            options?: Parameters<typeof client.v1.scim_config.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scim_config.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ScimConfigEnableKey() {
  return ['v1', '/v1/scim_config/enable', 'POST'] as const
}

export function usePostV1ScimConfigEnable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.scim_config.enable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.scim_config.enable.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scim_config.enable.post>[0]
      options?: Parameters<typeof client.v1.scim_config.enable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScimConfigEnableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scim_config.enable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scim_config.enable.post>[0]
        options?: Parameters<typeof client.v1.scim_config.enable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scim_config.enable.post>[0]
            options?: Parameters<typeof client.v1.scim_config.enable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scim_config.enable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ScimConfigRotateTokenKey() {
  return ['v1', '/v1/scim_config/rotate_token', 'POST'] as const
}

export function usePostV1ScimConfigRotateToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.scim_config.rotate_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scim_config.rotate_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scim_config.rotate_token.post>[0]
      options?: Parameters<typeof client.v1.scim_config.rotate_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScimConfigRotateTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scim_config.rotate_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scim_config.rotate_token.post>[0]
        options?: Parameters<typeof client.v1.scim_config.rotate_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scim_config.rotate_token.post>[0]
            options?: Parameters<typeof client.v1.scim_config.rotate_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scim_config.rotate_token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1ScimConfigDisableKey() {
  return ['v1', '/v1/scim_config/disable', 'POST'] as const
}

export function usePostV1ScimConfigDisable<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.scim_config.disable.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.scim_config.disable.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.scim_config.disable.post>[0]
      options?: Parameters<typeof client.v1.scim_config.disable.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScimConfigDisableKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.scim_config.disable.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.scim_config.disable.post>[0]
        options?: Parameters<typeof client.v1.scim_config.disable.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.scim_config.disable.post>[0]
            options?: Parameters<typeof client.v1.scim_config.disable.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.scim_config.disable.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AuditLogsListKey() {
  return ['v1', '/v1/audit_logs/list', 'POST'] as const
}

export function usePostV1AuditLogsList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.audit_logs.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.audit_logs.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.audit_logs.list.post>[0]
      options?: Parameters<typeof client.v1.audit_logs.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AuditLogsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.audit_logs.list.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.audit_logs.list.post>[0]
        options?: Parameters<typeof client.v1.audit_logs.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.audit_logs.list.post>[0]
            options?: Parameters<typeof client.v1.audit_logs.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.audit_logs.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicKey() {
  return ['public', '/public'] as const
}

export function useGetPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublic<
  TError = Exclude<Awaited<ReturnType<typeof client.public.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPublicKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPublicV1HealthKey() {
  return ['public', '/public/v1/health'] as const
}

export function useGetPublicV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPublicV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Health<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetPublicV1HealthKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPublicV1ApplicationsKey() {
  return ['public', '/public/v1/applications'] as const
}

export function useGetPublicV1Applications<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ApplicationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.applications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Applications<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.applications.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.applications.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.applications.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ApplicationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.applications.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.applications.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1ApplicationsKey() {
  return ['public', '/public/v1/applications', 'POST'] as const
}

export function usePostPublicV1Applications<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.applications.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.applications.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.applications.post>[0]
      options?: Parameters<typeof client.public.v1.applications.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1ApplicationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.applications.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.applications.post>[0]
        options?: Parameters<typeof client.public.v1.applications.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.applications.post>[0]
            options?: Parameters<typeof client.public.v1.applications.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.applications.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1ApplicationsApplicationIdKey(
  params: Parameters<typeof client.public.v1.applications>[0],
) {
  return ['public', '/public/v1/applications/{applicationId}', params] as const
}

export function useGetPublicV1ApplicationsApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ApplicationsApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1ApplicationsApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.applications>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.applications>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ApplicationsApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.applications(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1ApplicationsApplicationIdKey() {
  return ['public', '/public/v1/applications/{applicationId}', 'DELETE'] as const
}

export function useDeletePublicV1ApplicationsApplicationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.applications>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.applications>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1ApplicationsApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.applications>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.applications>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.applications>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.applications>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.applications>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .applications(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublicV1ApplicationsTokenKey() {
  return ['public', '/public/v1/applications/token', 'POST'] as const
}

export function usePostPublicV1ApplicationsToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.applications.token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.applications.token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.applications.token.post>[0]
      options?: Parameters<typeof client.public.v1.applications.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1ApplicationsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.applications.token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.applications.token.post>[0]
        options?: Parameters<typeof client.public.v1.applications.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.applications.token.post>[0]
            options?: Parameters<typeof client.public.v1.applications.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.applications.token.post(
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

export function getGetPublicV1JobsKey(options?: Parameters<typeof client.public.v1.jobs.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/jobs', keyArgs] as const
}

export function useGetPublicV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.jobs.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.jobs.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.jobs.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1JobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.jobs.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.jobs.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1JobsKey() {
  return ['public', '/public/v1/jobs', 'POST'] as const
}

export function usePostPublicV1Jobs<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.jobs.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.jobs.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.jobs.post>[0]
      options?: Parameters<typeof client.public.v1.jobs.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1JobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.public.v1.jobs.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.jobs.post>[0]
        options?: Parameters<typeof client.public.v1.jobs.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.jobs.post>[0]
            options?: Parameters<typeof client.public.v1.jobs.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.jobs.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1JobsJobIdKey(params: Parameters<typeof client.public.v1.jobs>[0]) {
  return ['public', '/public/v1/jobs/{jobId}', params] as const
}

export function useGetPublicV1JobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1JobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1JobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.jobs>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.jobs>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1JobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.jobs(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1JobsJobIdKey() {
  return ['public', '/public/v1/jobs/{jobId}', 'DELETE'] as const
}

export function useDeletePublicV1JobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.jobs>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.jobs>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1JobsJobIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.jobs>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.jobs>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.jobs>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.jobs>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.jobs>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.jobs(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1RegionsKey(
  options: Parameters<typeof client.public.v1.regions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/regions', keyArgs] as const
}

export function useGetPublicV1Regions<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.regions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1RegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Regions<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.regions.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.regions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.regions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1RegionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.regions.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.regions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1RegionsKey() {
  return ['public', '/public/v1/regions', 'POST'] as const
}

export function usePostPublicV1Regions<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.regions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.regions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.regions.post>[0]
      options?: Parameters<typeof client.public.v1.regions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1RegionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.public.v1.regions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.regions.post>[0]
        options?: Parameters<typeof client.public.v1.regions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.regions.post>[0]
            options?: Parameters<typeof client.public.v1.regions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.regions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1RegionsRegionIdKey(
  params: Parameters<typeof client.public.v1.regions>[0],
) {
  return ['public', '/public/v1/regions/{regionId}', params] as const
}

export function useGetPublicV1RegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1RegionsRegionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1RegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.regions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1RegionsRegionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1RegionsRegionIdKey() {
  return ['public', '/public/v1/regions/{regionId}', 'DELETE'] as const
}

export function useDeletePublicV1RegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.regions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1RegionsRegionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.regions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.regions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.regions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.regions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.regions(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1RegionsRegionIdKey() {
  return ['public', '/public/v1/regions/{regionId}', 'PATCH'] as const
}

export function usePatchPublicV1RegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.regions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.regions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.regions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1RegionsRegionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.regions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.regions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.regions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.regions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.regions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.regions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1DataplanesKey(
  options?: Parameters<typeof client.public.v1.dataplanes.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/dataplanes', keyArgs] as const
}

export function useGetPublicV1Dataplanes<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.dataplanes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.dataplanes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.dataplanes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DataplanesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.dataplanes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.dataplanes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Dataplanes<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.dataplanes.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.dataplanes.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.dataplanes.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DataplanesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.dataplanes.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.dataplanes.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1DataplanesKey() {
  return ['public', '/public/v1/dataplanes', 'POST'] as const
}

export function usePostPublicV1Dataplanes<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.dataplanes.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.dataplanes.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.dataplanes.post>[0]
      options?: Parameters<typeof client.public.v1.dataplanes.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1DataplanesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.dataplanes.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.dataplanes.post>[0]
        options?: Parameters<typeof client.public.v1.dataplanes.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.dataplanes.post>[0]
            options?: Parameters<typeof client.public.v1.dataplanes.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.dataplanes.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1DataplanesDataplaneIdKey(
  params: Parameters<typeof client.public.v1.dataplanes>[0],
) {
  return ['public', '/public/v1/dataplanes/{dataplaneId}', params] as const
}

export function useGetPublicV1DataplanesDataplaneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.dataplanes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DataplanesDataplaneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.dataplanes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1DataplanesDataplaneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.dataplanes>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DataplanesDataplaneIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.dataplanes(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1DataplanesDataplaneIdKey() {
  return ['public', '/public/v1/dataplanes/{dataplaneId}', 'DELETE'] as const
}

export function useDeletePublicV1DataplanesDataplaneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.dataplanes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1DataplanesDataplaneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .dataplanes(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1DataplanesDataplaneIdKey() {
  return ['public', '/public/v1/dataplanes/{dataplaneId}', 'PATCH'] as const
}

export function usePatchPublicV1DataplanesDataplaneId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.dataplanes>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.dataplanes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1DataplanesDataplaneIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.dataplanes>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.dataplanes>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.dataplanes>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.dataplanes>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .dataplanes(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1ConnectorDefinitionsKey(
  options: Parameters<typeof client.public.v1.connector_definitions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/connector_definitions', keyArgs] as const
}

export function useGetPublicV1ConnectorDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.connector_definitions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.connector_definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.connector_definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ConnectorDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.connector_definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.connector_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1ConnectorDefinitions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.connector_definitions.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.connector_definitions.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.connector_definitions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ConnectorDefinitionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.connector_definitions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.connector_definitions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesKey(
  params: Parameters<typeof client.public.v1.workspaces>[0],
) {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources',
    params,
  ] as const
}

export function useGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.public.v1.workspaces
            >['definitions']['declarative_sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.public.v1.workspaces
            >['definitions']['declarative_sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.declarative_sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.public.v1.workspaces
            >['definitions']['declarative_sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.public.v1.workspaces
            >['definitions']['declarative_sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.declarative_sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources',
    'POST',
  ] as const
}

export function usePostPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSources<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.public.v1.workspaces
            >['definitions']['declarative_sources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.public.v1.workspaces
          >['definitions']['declarative_sources']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.public.v1.workspaces
          >['definitions']['declarative_sources']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.public.v1.workspaces
            >['definitions']['declarative_sources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.public.v1.workspaces
          >['definitions']['declarative_sources']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.public.v1.workspaces
          >['definitions']['declarative_sources']['post']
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
              ReturnType<
                typeof client.public.v1.workspaces
              >['definitions']['declarative_sources']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.public.v1.workspaces
              >['definitions']['declarative_sources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.declarative_sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdKey(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
  >[0],
) {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources/{definitionId}',
    params,
    params2,
  ] as const
}

export function useGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdKey(
            params,
            params2,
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
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.declarative_sources(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdKey(
            params,
            params2,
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
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.declarative_sources(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources/{definitionId}',
    'PUT',
  ] as const
}

export function usePutPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutPublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.declarative_sources(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/declarative_sources/{definitionId}',
    'DELETE',
  ] as const
}

export function useDeletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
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
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeletePublicV1WorkspacesWorkspaceIdDefinitionsDeclarativeSourcesDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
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
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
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
                ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['declarative_sources']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.declarative_sources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesKey(
  params: Parameters<typeof client.public.v1.workspaces>[0],
) {
  return ['public', '/public/v1/workspaces/{workspaceId}/definitions/sources', params] as const
}

export function useGetPublicV1WorkspacesWorkspaceIdDefinitionsSources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1WorkspacesWorkspaceIdDefinitionsSources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1WorkspacesWorkspaceIdDefinitionsSourcesKey() {
  return ['public', '/public/v1/workspaces/{workspaceId}/definitions/sources', 'POST'] as const
}

export function usePostPublicV1WorkspacesWorkspaceIdDefinitionsSources<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1WorkspacesWorkspaceIdDefinitionsSourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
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
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdKey(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>[0],
) {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/sources/{definitionId}',
    params,
    params2,
  ] as const
}

export function useGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.sources(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.sources(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/sources/{definitionId}',
    'PUT',
  ] as const
}

export function usePutPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.sources(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/sources/{definitionId}',
    'DELETE',
  ] as const
}

export function useDeletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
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
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeletePublicV1WorkspacesWorkspaceIdDefinitionsSourcesDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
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
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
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
                ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['sources']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.sources(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsKey(
  params: Parameters<typeof client.public.v1.workspaces>[0],
) {
  return ['public', '/public/v1/workspaces/{workspaceId}/definitions/destinations', params] as const
}

export function useGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsKey() {
  return ['public', '/public/v1/workspaces/{workspaceId}/definitions/destinations', 'POST'] as const
}

export function usePostPublicV1WorkspacesWorkspaceIdDefinitionsDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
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
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.destinations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdKey(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
  >[0],
) {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/destinations/{definitionId}',
    params,
    params2,
  ] as const
}

export function useGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.destinations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.destinations(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/destinations/{definitionId}',
    'PUT',
  ] as const
}

export function usePutPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutPublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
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
            body: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.destinations(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/definitions/destinations/{definitionId}',
    'DELETE',
  ] as const
}

export function useDeletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<
    ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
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
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeletePublicV1WorkspacesWorkspaceIdDefinitionsDestinationsDefinitionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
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
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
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
                ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<typeof client.public.v1.workspaces>['definitions']['destinations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .definitions.destinations(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1SourcesKey(
  options?: Parameters<typeof client.public.v1.sources.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/sources', keyArgs] as const
}

export function useGetPublicV1Sources<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1SourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Sources<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.sources.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.sources.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.sources.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1SourcesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.sources.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.sources.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1SourcesKey() {
  return ['public', '/public/v1/sources', 'POST'] as const
}

export function usePostPublicV1Sources<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.sources.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.sources.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.sources.post>[0]
      options?: Parameters<typeof client.public.v1.sources.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1SourcesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.public.v1.sources.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.sources.post>[0]
        options?: Parameters<typeof client.public.v1.sources.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.sources.post>[0]
            options?: Parameters<typeof client.public.v1.sources.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.sources.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1SourcesSourceIdKey(
  params: Parameters<typeof client.public.v1.sources>[0],
  options?: Parameters<ReturnType<typeof client.public.v1.sources>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/sources/{sourceId}', params, keyArgs] as const
}

export function useGetPublicV1SourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1SourcesSourceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1SourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.sources>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.sources>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1SourcesSourceIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.sources(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPublicV1SourcesSourceIdKey() {
  return ['public', '/public/v1/sources/{sourceId}', 'PUT'] as const
}

export function usePutPublicV1SourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.sources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.sources>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPublicV1SourcesSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.sources>['put']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.sources>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.sources>['put']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.sources>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.sources(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1SourcesSourceIdKey() {
  return ['public', '/public/v1/sources/{sourceId}', 'DELETE'] as const
}

export function useDeletePublicV1SourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.sources>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1SourcesSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.sources>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.sources>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.sources>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.sources>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.sources(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1SourcesSourceIdKey() {
  return ['public', '/public/v1/sources/{sourceId}', 'PATCH'] as const
}

export function usePatchPublicV1SourcesSourceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.sources>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.sources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.sources>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1SourcesSourceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.sources>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.sources>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.sources>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.sources>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.sources>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.sources(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1DestinationsKey(
  options?: Parameters<typeof client.public.v1.destinations.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/destinations', keyArgs] as const
}

export function useGetPublicV1Destinations<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.destinations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.destinations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Destinations<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.destinations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.destinations.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.destinations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DestinationsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.destinations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.destinations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1DestinationsKey() {
  return ['public', '/public/v1/destinations', 'POST'] as const
}

export function usePostPublicV1Destinations<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.destinations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.destinations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.destinations.post>[0]
      options?: Parameters<typeof client.public.v1.destinations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1DestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.destinations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.destinations.post>[0]
        options?: Parameters<typeof client.public.v1.destinations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.destinations.post>[0]
            options?: Parameters<typeof client.public.v1.destinations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.destinations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1DestinationsDestinationIdKey(
  params: Parameters<typeof client.public.v1.destinations>[0],
  options?: Parameters<ReturnType<typeof client.public.v1.destinations>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/destinations/{destinationId}', params, keyArgs] as const
}

export function useGetPublicV1DestinationsDestinationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.destinations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DestinationsDestinationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.destinations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1DestinationsDestinationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.destinations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.destinations>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1DestinationsDestinationIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.destinations(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPublicV1DestinationsDestinationIdKey() {
  return ['public', '/public/v1/destinations/{destinationId}', 'PUT'] as const
}

export function usePutPublicV1DestinationsDestinationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.destinations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.destinations>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPublicV1DestinationsDestinationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.destinations>['put']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.destinations>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.destinations>['put']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.destinations>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .destinations(params)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1DestinationsDestinationIdKey() {
  return ['public', '/public/v1/destinations/{destinationId}', 'DELETE'] as const
}

export function useDeletePublicV1DestinationsDestinationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.destinations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.destinations>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1DestinationsDestinationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.destinations>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.destinations>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.destinations>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.destinations>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .destinations(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1DestinationsDestinationIdKey() {
  return ['public', '/public/v1/destinations/{destinationId}', 'PATCH'] as const
}

export function usePatchPublicV1DestinationsDestinationId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.destinations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.destinations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.destinations>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1DestinationsDestinationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.destinations>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.destinations>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.destinations>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.destinations>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.destinations>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .destinations(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1OauthCallbackKey(
  options?: Parameters<typeof client.public.v1.oauth.callback.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/oauth/callback', keyArgs] as const
}

export function useGetPublicV1OauthCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.oauth.callback.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.oauth.callback.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.oauth.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1OauthCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.oauth.callback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.oauth.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1OauthCallback<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.oauth.callback.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.oauth.callback.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.oauth.callback.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1OauthCallbackKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.oauth.callback.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.oauth.callback.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1SourcesInitiateOAuthKey() {
  return ['public', '/public/v1/sources/initiateOAuth', 'POST'] as const
}

export function usePostPublicV1SourcesInitiateOAuth<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.sources.initiateOAuth.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.sources.initiateOAuth.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.sources.initiateOAuth.post>[0]
      options?: Parameters<typeof client.public.v1.sources.initiateOAuth.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1SourcesInitiateOAuthKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.sources.initiateOAuth.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.sources.initiateOAuth.post>[0]
        options?: Parameters<typeof client.public.v1.sources.initiateOAuth.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.sources.initiateOAuth.post>[0]
            options?: Parameters<typeof client.public.v1.sources.initiateOAuth.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.sources.initiateOAuth.post(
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

export function getGetPublicV1ConnectionsKey(
  options?: Parameters<typeof client.public.v1.connections.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/connections', keyArgs] as const
}

export function useGetPublicV1Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.connections.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.connections.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.connections.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ConnectionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.connections.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.connections.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1ConnectionsKey() {
  return ['public', '/public/v1/connections', 'POST'] as const
}

export function usePostPublicV1Connections<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.connections.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.connections.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.connections.post>[0]
      options?: Parameters<typeof client.public.v1.connections.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1ConnectionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.connections.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.connections.post>[0]
        options?: Parameters<typeof client.public.v1.connections.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.connections.post>[0]
            options?: Parameters<typeof client.public.v1.connections.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.connections.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1ConnectionsConnectionIdKey(
  params: Parameters<typeof client.public.v1.connections>[0],
) {
  return ['public', '/public/v1/connections/{connectionId}', params] as const
}

export function useGetPublicV1ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ConnectionsConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.connections>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.connections>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1ConnectionsConnectionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.connections(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1ConnectionsConnectionIdKey() {
  return ['public', '/public/v1/connections/{connectionId}', 'DELETE'] as const
}

export function useDeletePublicV1ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.connections>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1ConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.connections>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.connections>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.connections>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.connections>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .connections(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1ConnectionsConnectionIdKey() {
  return ['public', '/public/v1/connections/{connectionId}', 'PATCH'] as const
}

export function usePatchPublicV1ConnectionsConnectionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.connections>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.connections>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1ConnectionsConnectionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.connections>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.connections>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.connections>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.connections>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.connections>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .connections(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1StreamsKey(
  options: Parameters<typeof client.public.v1.streams.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/streams', keyArgs] as const
}

export function useGetPublicV1Streams<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.streams.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.streams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.streams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1StreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.streams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.streams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Streams<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.streams.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.streams.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.streams.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1StreamsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.streams.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.streams.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesKey(
  options?: Parameters<typeof client.public.v1.workspaces.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/workspaces', keyArgs] as const
}

export function useGetPublicV1Workspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Workspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.workspaces.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.workspaces.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.workspaces.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.workspaces.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.workspaces.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1WorkspacesKey() {
  return ['public', '/public/v1/workspaces', 'POST'] as const
}

export function usePostPublicV1Workspaces<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.workspaces.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.workspaces.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.workspaces.post>[0]
      options?: Parameters<typeof client.public.v1.workspaces.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1WorkspacesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.workspaces.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.workspaces.post>[0]
        options?: Parameters<typeof client.public.v1.workspaces.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.workspaces.post>[0]
            options?: Parameters<typeof client.public.v1.workspaces.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.workspaces.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1WorkspacesWorkspaceIdKey(
  params: Parameters<typeof client.public.v1.workspaces>[0],
) {
  return ['public', '/public/v1/workspaces/{workspaceId}', params] as const
}

export function useGetPublicV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1WorkspacesWorkspaceIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.workspaces(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1WorkspacesWorkspaceIdKey() {
  return ['public', '/public/v1/workspaces/{workspaceId}', 'DELETE'] as const
}

export function useDeletePublicV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1WorkspacesWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.workspaces>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.workspaces>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1WorkspacesWorkspaceIdKey() {
  return ['public', '/public/v1/workspaces/{workspaceId}', 'PATCH'] as const
}

export function usePatchPublicV1WorkspacesWorkspaceId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.workspaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1WorkspacesWorkspaceIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.workspaces>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.workspaces>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.workspaces>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.workspaces>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutPublicV1WorkspacesWorkspaceIdOauthCredentialsKey() {
  return ['public', '/public/v1/workspaces/{workspaceId}/oauthCredentials', 'PUT'] as const
}

export function usePutPublicV1WorkspacesWorkspaceIdOauthCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPublicV1WorkspacesWorkspaceIdOauthCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']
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
              ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .oauthCredentials.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeNameKey() {
  return [
    'public',
    '/public/v1/workspaces/{workspaceId}/oauthCredentials/{actorType}/{name}',
    'DELETE',
  ] as const
}

export function useDeletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.workspaces>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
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
            ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeletePublicV1WorkspacesWorkspaceIdOauthCredentialsActorTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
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
            ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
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
                ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.public.v1.workspaces>['oauthCredentials']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .workspaces(params)
          .oauthCredentials(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1PermissionsPermissionIdKey(
  params: Parameters<typeof client.public.v1.permissions>[0],
) {
  return ['public', '/public/v1/permissions/{permissionId}', params] as const
}

export function useGetPublicV1PermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1PermissionsPermissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1PermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.permissions>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.permissions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1PermissionsPermissionIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.permissions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1PermissionsPermissionIdKey() {
  return ['public', '/public/v1/permissions/{permissionId}', 'DELETE'] as const
}

export function useDeletePublicV1PermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.permissions>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1PermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.permissions>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.permissions>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.permissions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.permissions>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .permissions(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1PermissionsPermissionIdKey() {
  return ['public', '/public/v1/permissions/{permissionId}', 'PATCH'] as const
}

export function usePatchPublicV1PermissionsPermissionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.permissions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.permissions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.permissions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1PermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.permissions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.permissions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.permissions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.permissions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.permissions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .permissions(params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1PermissionsKey(
  options?: Parameters<typeof client.public.v1.permissions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/permissions', keyArgs] as const
}

export function useGetPublicV1Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.permissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1PermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.permissions.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.permissions.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.permissions.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1PermissionsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.permissions.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1PermissionsKey() {
  return ['public', '/public/v1/permissions', 'POST'] as const
}

export function usePostPublicV1Permissions<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.permissions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.permissions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.permissions.post>[0]
      options?: Parameters<typeof client.public.v1.permissions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1PermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.permissions.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.permissions.post>[0]
        options?: Parameters<typeof client.public.v1.permissions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.permissions.post>[0]
            options?: Parameters<typeof client.public.v1.permissions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1OrganizationsKey() {
  return ['public', '/public/v1/organizations'] as const
}

export function useGetPublicV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1OrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Organizations<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.organizations.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1OrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutPublicV1OrganizationsOrganizationIdOauthCredentialsKey() {
  return ['public', '/public/v1/organizations/{organizationId}/oauthCredentials', 'PUT'] as const
}

export function usePutPublicV1OrganizationsOrganizationIdOauthCredentials<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.organizations>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutPublicV1OrganizationsOrganizationIdOauthCredentialsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']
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
              ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.public.v1.organizations>['oauthCredentials']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .organizations(params)
          .oauthCredentials.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeNameKey() {
  return [
    'public',
    '/public/v1/organizations/{organizationId}/oauthCredentials/{actorType}/{name}',
    'DELETE',
  ] as const
}

export function useDeletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.organizations>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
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
            ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeletePublicV1OrganizationsOrganizationIdOauthCredentialsActorTypeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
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
            ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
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
                ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.public.v1.organizations>['oauthCredentials']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .organizations(params)
          .oauthCredentials(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1UsersKey(options: Parameters<typeof client.public.v1.users.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/users', keyArgs] as const
}

export function useGetPublicV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Users<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.users.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.users.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.public.v1.users.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1UsersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.users.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.users.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetPublicV1GroupsKey(
  options?: Parameters<typeof client.public.v1.groups.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/groups', keyArgs] as const
}

export function useGetPublicV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.groups.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.groups.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.groups.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.groups.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1GroupsKey() {
  return ['public', '/public/v1/groups', 'POST'] as const
}

export function usePostPublicV1Groups<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.groups.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.groups.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.groups.post>[0]
      options?: Parameters<typeof client.public.v1.groups.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1GroupsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.public.v1.groups.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.groups.post>[0]
        options?: Parameters<typeof client.public.v1.groups.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.groups.post>[0]
            options?: Parameters<typeof client.public.v1.groups.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.groups.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1GroupsGroupIdKey(
  params: Parameters<typeof client.public.v1.groups>[0],
) {
  return ['public', '/public/v1/groups/{groupId}', params] as const
}

export function useGetPublicV1GroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1GroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.groups>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsGroupIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1GroupsGroupIdKey() {
  return ['public', '/public/v1/groups/{groupId}', 'DELETE'] as const
}

export function useDeletePublicV1GroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1GroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.groups>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.groups>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.groups>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.groups(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1GroupsGroupIdKey() {
  return ['public', '/public/v1/groups/{groupId}', 'PATCH'] as const
}

export function usePatchPublicV1GroupsGroupId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1GroupsGroupIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.groups>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.groups>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.groups>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.groups(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1GroupsGroupIdMembersKey(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: Parameters<ReturnType<typeof client.public.v1.groups>['members']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/groups/{groupId}/members', params, keyArgs] as const
}

export function useGetPublicV1GroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1GroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.groups>['members']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsGroupIdMembersKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups(params).members.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1GroupsGroupIdMembersKey() {
  return ['public', '/public/v1/groups/{groupId}/members', 'POST'] as const
}

export function usePostPublicV1GroupsGroupIdMembers<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['members']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1GroupsGroupIdMembersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['members']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.groups>['members']['post']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['members']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.groups>['members']['post']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.groups>['members']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .groups(params)
          .members.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1GroupsGroupIdMembersUserIdKey() {
  return ['public', '/public/v1/groups/{groupId}/members/{userId}', 'DELETE'] as const
}

export function useDeletePublicV1GroupsGroupIdMembersUserId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.groups>['members']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1GroupsGroupIdMembersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']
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
              ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.public.v1.groups>['members']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .groups(params)
          .members(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1GroupsGroupIdPermissionsKey(
  params: Parameters<typeof client.public.v1.groups>[0],
) {
  return ['public', '/public/v1/groups/{groupId}/permissions', params] as const
}

export function useGetPublicV1GroupsGroupIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsGroupIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1GroupsGroupIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1GroupsGroupIdPermissionsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.groups(params).permissions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1GroupsGroupIdPermissionsKey() {
  return ['public', '/public/v1/groups/{groupId}/permissions', 'POST'] as const
}

export function usePostPublicV1GroupsGroupIdPermissions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1GroupsGroupIdPermissionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']['post']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.public.v1.groups>['permissions']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .groups(params)
          .permissions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePublicV1GroupsGroupIdPermissionsPermissionIdKey() {
  return ['public', '/public/v1/groups/{groupId}/permissions/{permissionId}', 'DELETE'] as const
}

export function useDeletePublicV1GroupsGroupIdPermissionsPermissionId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.groups>[0],
  params2: Parameters<ReturnType<typeof client.public.v1.groups>['permissions']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1GroupsGroupIdPermissionsPermissionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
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
              ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.public.v1.groups>['permissions']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1
          .groups(params)
          .permissions(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1TagsKey(options?: Parameters<typeof client.public.v1.tags.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['public', '/public/v1/tags', keyArgs] as const
}

export function useGetPublicV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.public.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.tags.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.tags.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.tags.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1TagsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.public.v1.tags.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.tags.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPublicV1TagsKey() {
  return ['public', '/public/v1/tags', 'POST'] as const
}

export function usePostPublicV1Tags<
  TError = Exclude<Awaited<ReturnType<typeof client.public.v1.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.public.v1.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.tags.post>[0]
      options?: Parameters<typeof client.public.v1.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1TagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.public.v1.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.tags.post>[0]
        options?: Parameters<typeof client.public.v1.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.tags.post>[0]
            options?: Parameters<typeof client.public.v1.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPublicV1TagsTagIdKey(params: Parameters<typeof client.public.v1.tags>[0]) {
  return ['public', '/public/v1/tags/{tagId}', params] as const
}

export function useGetPublicV1TagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1TagsTagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1TagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.public.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1TagsTagIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeletePublicV1TagsTagIdKey() {
  return ['public', '/public/v1/tags/{tagId}', 'DELETE'] as const
}

export function useDeletePublicV1TagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.tags>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePublicV1TagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.public.v1.tags>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.tags>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.public.v1.tags>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.tags>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.tags(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchPublicV1TagsTagIdKey() {
  return ['public', '/public/v1/tags/{tagId}', 'PATCH'] as const
}

export function usePatchPublicV1TagsTagId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.public.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.tags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.tags>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPublicV1TagsTagIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.public.v1.tags>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.public.v1.tags>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.public.v1.tags>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.public.v1.tags>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.public.v1.tags>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.tags(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPublicV1EmbeddedWidgetTokenKey() {
  return ['public', '/public/v1/embedded/widget_token', 'POST'] as const
}

export function usePostPublicV1EmbeddedWidgetToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.embedded.widget_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.embedded.widget_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.embedded.widget_token.post>[0]
      options?: Parameters<typeof client.public.v1.embedded.widget_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1EmbeddedWidgetTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.embedded.widget_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.embedded.widget_token.post>[0]
        options?: Parameters<typeof client.public.v1.embedded.widget_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.embedded.widget_token.post>[0]
            options?: Parameters<typeof client.public.v1.embedded.widget_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.embedded.widget_token.post(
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

export function getPostPublicV1EmbeddedScopedTokenKey() {
  return ['public', '/public/v1/embedded/scoped_token', 'POST'] as const
}

export function usePostPublicV1EmbeddedScopedToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.embedded.scoped_token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.embedded.scoped_token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.public.v1.embedded.scoped_token.post>[0]
      options?: Parameters<typeof client.public.v1.embedded.scoped_token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPublicV1EmbeddedScopedTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.embedded.scoped_token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.public.v1.embedded.scoped_token.post>[0]
        options?: Parameters<typeof client.public.v1.embedded.scoped_token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.public.v1.embedded.scoped_token.post>[0]
            options?: Parameters<typeof client.public.v1.embedded.scoped_token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.public.v1.embedded.scoped_token.post(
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

export function getGetPublicV1EmbeddedOrganizationsKey() {
  return ['public', '/public/v1/embedded/organizations'] as const
}

export function useGetPublicV1EmbeddedOrganizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.embedded.organizations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.embedded.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.embedded.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1EmbeddedOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.embedded.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.embedded.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPublicV1EmbeddedOrganizations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.public.v1.embedded.organizations.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.public.v1.embedded.organizations.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.public.v1.embedded.organizations.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPublicV1EmbeddedOrganizationsKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.public.v1.embedded.organizations.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.public.v1.embedded.organizations.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ServiceAccountsTokenKey() {
  return ['v1', '/v1/service_accounts/token', 'POST'] as const
}

export function usePostV1ServiceAccountsToken<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.service_accounts.token.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.service_accounts.token.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.service_accounts.token.post>[0]
      options?: Parameters<typeof client.v1.service_accounts.token.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ServiceAccountsTokenKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.service_accounts.token.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.service_accounts.token.post>[0]
        options?: Parameters<typeof client.v1.service_accounts.token.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.service_accounts.token.post>[0]
            options?: Parameters<typeof client.v1.service_accounts.token.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.service_accounts.token.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1DomainVerificationsCreateKey() {
  return ['v1', '/v1/domain_verifications/create', 'POST'] as const
}

export function usePostV1DomainVerificationsCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain_verifications.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain_verifications.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domain_verifications.create.post>[0]
      options?: Parameters<typeof client.v1.domain_verifications.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainVerificationsCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domain_verifications.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domain_verifications.create.post>[0]
        options?: Parameters<typeof client.v1.domain_verifications.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domain_verifications.create.post>[0]
            options?: Parameters<typeof client.v1.domain_verifications.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain_verifications.create.post(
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

export function getPostV1DomainVerificationsListKey() {
  return ['v1', '/v1/domain_verifications/list', 'POST'] as const
}

export function usePostV1DomainVerificationsList<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain_verifications.list.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain_verifications.list.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domain_verifications.list.post>[0]
      options?: Parameters<typeof client.v1.domain_verifications.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainVerificationsListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domain_verifications.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domain_verifications.list.post>[0]
        options?: Parameters<typeof client.v1.domain_verifications.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domain_verifications.list.post>[0]
            options?: Parameters<typeof client.v1.domain_verifications.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain_verifications.list.post(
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

export function getPostV1DomainVerificationsDeleteKey() {
  return ['v1', '/v1/domain_verifications/delete', 'POST'] as const
}

export function usePostV1DomainVerificationsDelete<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain_verifications.delete.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain_verifications.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domain_verifications.delete.post>[0]
      options?: Parameters<typeof client.v1.domain_verifications.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainVerificationsDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domain_verifications.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domain_verifications.delete.post>[0]
        options?: Parameters<typeof client.v1.domain_verifications.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domain_verifications.delete.post>[0]
            options?: Parameters<typeof client.v1.domain_verifications.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain_verifications.delete.post(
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

export function getPostV1DomainVerificationsResetKey() {
  return ['v1', '/v1/domain_verifications/reset', 'POST'] as const
}

export function usePostV1DomainVerificationsReset<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.domain_verifications.reset.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.domain_verifications.reset.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.domain_verifications.reset.post>[0]
      options?: Parameters<typeof client.v1.domain_verifications.reset.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1DomainVerificationsResetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.domain_verifications.reset.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.domain_verifications.reset.post>[0]
        options?: Parameters<typeof client.v1.domain_verifications.reset.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.domain_verifications.reset.post>[0]
            options?: Parameters<typeof client.v1.domain_verifications.reset.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.domain_verifications.reset.post(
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

export function getPostV1AirbyteReleasesCreateKey() {
  return ['v1', '/v1/airbyte_releases/create', 'POST'] as const
}

export function usePostV1AirbyteReleasesCreate<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.airbyte_releases.create.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.airbyte_releases.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.airbyte_releases.create.post>[0]
      options?: Parameters<typeof client.v1.airbyte_releases.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AirbyteReleasesCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.airbyte_releases.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.airbyte_releases.create.post>[0]
        options?: Parameters<typeof client.v1.airbyte_releases.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.airbyte_releases.create.post>[0]
            options?: Parameters<typeof client.v1.airbyte_releases.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.airbyte_releases.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLinkCreateKey() {
  return ['v1', '/v1/private_link/create', 'POST'] as const
}

export function usePostV1PrivateLinkCreate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private_link.create.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private_link.create.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private_link.create.post>[0]
      options?: Parameters<typeof client.v1.private_link.create.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLinkCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private_link.create.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private_link.create.post>[0]
        options?: Parameters<typeof client.v1.private_link.create.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private_link.create.post>[0]
            options?: Parameters<typeof client.v1.private_link.create.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private_link.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLinkListKey() {
  return ['v1', '/v1/private_link/list', 'POST'] as const
}

export function usePostV1PrivateLinkList<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private_link.list.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private_link.list.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private_link.list.post>[0]
      options?: Parameters<typeof client.v1.private_link.list.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLinkListKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private_link.list.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private_link.list.post>[0]
        options?: Parameters<typeof client.v1.private_link.list.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private_link.list.post>[0]
            options?: Parameters<typeof client.v1.private_link.list.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private_link.list.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLinkDeleteKey() {
  return ['v1', '/v1/private_link/delete', 'POST'] as const
}

export function usePostV1PrivateLinkDelete<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private_link.delete.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private_link.delete.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private_link.delete.post>[0]
      options?: Parameters<typeof client.v1.private_link.delete.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLinkDeleteKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private_link.delete.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private_link.delete.post>[0]
        options?: Parameters<typeof client.v1.private_link.delete.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private_link.delete.post>[0]
            options?: Parameters<typeof client.v1.private_link.delete.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private_link.delete.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLinkGetKey() {
  return ['v1', '/v1/private_link/get', 'POST'] as const
}

export function usePostV1PrivateLinkGet<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private_link.get.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.private_link.get.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private_link.get.post>[0]
      options?: Parameters<typeof client.v1.private_link.get.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLinkGetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.private_link.get.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private_link.get.post>[0]
        options?: Parameters<typeof client.v1.private_link.get.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private_link.get.post>[0]
            options?: Parameters<typeof client.v1.private_link.get.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private_link.get.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLinkUpdateKey() {
  return ['v1', '/v1/private_link/update', 'POST'] as const
}

export function usePostV1PrivateLinkUpdate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.private_link.update.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private_link.update.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private_link.update.post>[0]
      options?: Parameters<typeof client.v1.private_link.update.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLinkUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private_link.update.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private_link.update.post>[0]
        options?: Parameters<typeof client.v1.private_link.update.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private_link.update.post>[0]
            options?: Parameters<typeof client.v1.private_link.update.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private_link.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1PrivateLinkListByStatusKey() {
  return ['v1', '/v1/private_link/list_by_status', 'POST'] as const
}

export function usePostV1PrivateLinkListByStatus<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v1.private_link.list_by_status.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.private_link.list_by_status.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.private_link.list_by_status.post>[0]
      options?: Parameters<typeof client.v1.private_link.list_by_status.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PrivateLinkListByStatusKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.private_link.list_by_status.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.private_link.list_by_status.post>[0]
        options?: Parameters<typeof client.v1.private_link.list_by_status.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.private_link.list_by_status.post>[0]
            options?: Parameters<typeof client.v1.private_link.list_by_status.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.private_link.list_by_status.post(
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

export function getGetV1OrganizationsOrganizationIdToolCallsUsageKey(
  params: Parameters<typeof client.v1.organizations>[0],
) {
  return ['v1', '/v1/organizations/{organizationId}/tool_calls/usage', params] as const
}

export function useGetV1OrganizationsOrganizationIdToolCallsUsage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdToolCallsUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .tool_calls.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1OrganizationsOrganizationIdToolCallsUsage<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.organizations>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1OrganizationsOrganizationIdToolCallsUsageKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.organizations>['tool_calls']['usage']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .organizations(params)
          .tool_calls.usage.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
