import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getEgm2008Key() {
  return ['egm2008'] as const
}

export function getEgm2008GeoidHeightQueryKey(
  options: Parameters<typeof client.egm2008.geoid_height.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['egm2008', '/egm2008/geoid_height', keyArgs] as const
}

export function getEgm2008GeoidHeightQueryOptions(
  options: Parameters<typeof client.egm2008.geoid_height.get>[0],
) {
  return {
    queryKey: getEgm2008GeoidHeightQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.egm2008.geoid_height.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEgm2008GeoidHeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEgm2008GeoidHeightQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.egm2008.geoid_height.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEgm2008GeoidHeightQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.egm2008.geoid_height.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getEgm2008GravityAnomalyQueryKey(
  options: Parameters<typeof client.egm2008.gravity_anomaly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['egm2008', '/egm2008/gravity_anomaly', keyArgs] as const
}

export function getEgm2008GravityAnomalyQueryOptions(
  options: Parameters<typeof client.egm2008.gravity_anomaly.get>[0],
) {
  return {
    queryKey: getEgm2008GravityAnomalyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.egm2008.gravity_anomaly.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEgm2008GravityAnomaly<
  TData = Extract<
    Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getEgm2008GravityAnomalyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.egm2008.gravity_anomaly.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEgm2008GravityAnomalyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.egm2008.gravity_anomaly.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
