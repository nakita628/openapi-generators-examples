import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function useGcrFluxDlr<
  TData = Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGcrFluxDlrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gcr.flux_dlr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGcrFluxDlrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGcrFluxDlr<
  TData = Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.gcr.flux_dlr.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGcrFluxDlrQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.gcr.flux_dlr.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGcrFluxDlrQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTrappedFluxMean<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_mean.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_mean.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trapped.flux_mean.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrappedFluxMeanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trapped.flux_mean.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrappedFluxMeanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrappedFluxMean<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_mean.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_mean.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.trapped.flux_mean.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getTrappedFluxMeanQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trapped.flux_mean.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrappedFluxMeanQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function useTrappedFluxPercentile<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrappedFluxPercentileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trapped.flux_percentile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getTrappedFluxPercentileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseTrappedFluxPercentile<
  TData = Extract<
    Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.trapped.flux_percentile.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getTrappedFluxPercentileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.trapped.flux_percentile.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getTrappedFluxPercentileQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
