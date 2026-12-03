import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function getEgm2008GeoidHeightQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>['error'], null>,
>(options: Parameters<typeof client.egm2008.geoid_height.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getEgm2008GeoidHeightQueryKey>
  >({
    queryKey: getEgm2008GeoidHeightQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.egm2008.geoid_height.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEgm2008GeoidHeight<
  TData = Extract<
    Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.egm2008.geoid_height.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEgm2008GeoidHeightQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.egm2008.geoid_height.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEgm2008GeoidHeightQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getEgm2008GravityAnomalyQueryKey(
  options: Parameters<typeof client.egm2008.gravity_anomaly.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['egm2008', '/egm2008/gravity_anomaly', keyArgs] as const
}

export function getEgm2008GravityAnomalyQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>['error'], null>,
>(options: Parameters<typeof client.egm2008.gravity_anomaly.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEgm2008GravityAnomalyQueryKey>
  >({
    queryKey: getEgm2008GravityAnomalyQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.egm2008.gravity_anomaly.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEgm2008GravityAnomaly<
  TData = Extract<
    Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.egm2008.gravity_anomaly.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEgm2008GravityAnomalyQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.egm2008.gravity_anomaly.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getEgm2008GravityAnomalyQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
