import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getGcrKey() {
  return ['gcr'] as const
}

export function getTrappedKey() {
  return ['trapped'] as const
}

export function getGcrFluxDlrQueryKey(options: Parameters<typeof client.gcr.flux_dlr.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['gcr', '/gcr/flux_dlr', keyArgs] as const
}

export function getGcrFluxDlrQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>['error'], null>,
>(options: Parameters<typeof client.gcr.flux_dlr.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGcrFluxDlrQueryKey>
  >({
    queryKey: getGcrFluxDlrQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.gcr.flux_dlr.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createGcrFluxDlr<
  TData = Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getGcrFluxDlrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gcr.flux_dlr.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getGcrFluxDlrQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTrappedFluxMeanQueryKey(
  options: Parameters<typeof client.trapped.flux_mean.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trapped', '/trapped/flux_mean', keyArgs] as const
}

export function getTrappedFluxMeanQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_mean.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_mean.get>>['error'], null>,
>(options: Parameters<typeof client.trapped.flux_mean.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.trapped.flux_mean.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getTrappedFluxMeanQueryKey>
  >({
    queryKey: getTrappedFluxMeanQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trapped.flux_mean.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTrappedFluxMean<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_mean.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_mean.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.trapped.flux_mean.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrappedFluxMeanQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trapped.flux_mean.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTrappedFluxMeanQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getTrappedFluxPercentileQueryKey(
  options: Parameters<typeof client.trapped.flux_percentile.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['trapped', '/trapped/flux_percentile', keyArgs] as const
}

export function getTrappedFluxPercentileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>['error'], null>,
>(options: Parameters<typeof client.trapped.flux_percentile.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getTrappedFluxPercentileQueryKey>
  >({
    queryKey: getTrappedFluxPercentileQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.trapped.flux_percentile.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createTrappedFluxPercentile<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getTrappedFluxPercentileQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trapped.flux_percentile.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getTrappedFluxPercentileQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
