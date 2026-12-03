import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getApiV1QueryKey() {
  return ['api', '/api/v1'] as const
}

export function getApiV1QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1QueryKey>
  >({
    queryKey: getApiV1QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1QueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1QueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1GroundhogsQueryKey(
  options?: Parameters<typeof client.api.v1.groundhogs.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/groundhogs', keyArgs] as const
}

export function getApiV1GroundhogsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.groundhogs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GroundhogsQueryKey>
  >({
    queryKey: getApiV1GroundhogsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.groundhogs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Groundhogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GroundhogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.groundhogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1GroundhogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Groundhogs<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.groundhogs.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GroundhogsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.groundhogs.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1GroundhogsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1GroundhogsSlugQueryKey(
  params: Parameters<typeof client.api.v1.groundhogs>[0],
) {
  return ['api', '/api/v1/groundhogs/{slug}', params] as const
}

export function getApiV1GroundhogsSlugQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.groundhogs>[0],
  options?: Parameters<ReturnType<typeof client.api.v1.groundhogs>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1GroundhogsSlugQueryKey>
  >({
    queryKey: getApiV1GroundhogsSlugQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1
        .groundhogs(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1GroundhogsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.groundhogs>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GroundhogsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.groundhogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getApiV1GroundhogsSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseApiV1GroundhogsSlug<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.v1.groundhogs>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.api.v1.groundhogs>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1GroundhogsSlugQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.api.v1.groundhogs>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getApiV1GroundhogsSlugQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getApiV1PredictionsQueryKey(
  options?: Parameters<typeof client.api.v1.predictions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/v1/predictions', keyArgs] as const
}

export function getApiV1PredictionsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.predictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.predictions.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.predictions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.predictions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1PredictionsQueryKey>
  >({
    queryKey: getApiV1PredictionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.predictions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Predictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.predictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.predictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.predictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1PredictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Predictions<
  TData = Extract<
    Awaited<ReturnType<typeof client.api.v1.predictions.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.predictions.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.predictions.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1PredictionsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.predictions.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1PredictionsQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getApiV1SpecQueryKey() {
  return ['api', '/api/v1/spec'] as const
}

export function getApiV1SpecQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spec.get>>['error'], null>,
>(options?: Parameters<typeof client.api.v1.spec.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getApiV1SpecQueryKey>
  >({
    queryKey: getApiV1SpecQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.api.v1.spec.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useApiV1Spec<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spec.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getApiV1SpecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseApiV1Spec<
  TData = Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.api.v1.spec.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.api.v1.spec.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getApiV1SpecQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.api.v1.spec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getApiV1SpecQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
