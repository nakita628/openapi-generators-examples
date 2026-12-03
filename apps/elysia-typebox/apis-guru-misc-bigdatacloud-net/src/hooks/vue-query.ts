import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getDataIpGeolocationFullQueryKey(
  options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/ip-geolocation-full', keyArgs] as const
}

export function getDataIpGeolocationFullQueryOptions(
  options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0],
) {
  return {
    queryKey: getDataIpGeolocationFullQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data['ip-geolocation-full'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataIpGeolocationFull<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.data)['ip-geolocation-full']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataIpGeolocationFullQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-full']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataIpGeolocationFullQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data['ip-geolocation-full'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDataIpGeolocationWithConfidenceQueryKey(
  options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/ip-geolocation-with-confidence', keyArgs] as const
}

export function getDataIpGeolocationWithConfidenceQueryOptions(
  options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0],
) {
  return {
    queryKey: getDataIpGeolocationWithConfidenceQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data['ip-geolocation-with-confidence'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataIpGeolocationWithConfidence<
  TData = Extract<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.data)['ip-geolocation-with-confidence']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataIpGeolocationWithConfidenceQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.data)['ip-geolocation-with-confidence']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataIpGeolocationWithConfidenceQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data['ip-geolocation-with-confidence'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
