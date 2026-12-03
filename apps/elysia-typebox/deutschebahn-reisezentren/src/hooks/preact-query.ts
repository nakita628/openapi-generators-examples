import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getReisezentrenKey() {
  return ['reisezentren'] as const
}

export function getReisezentrenQueryKey(options?: Parameters<typeof client.reisezentren.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reisezentren', '/reisezentren', keyArgs] as const
}

export function getReisezentrenQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reisezentren.get>>['error'], null>,
>(options?: Parameters<typeof client.reisezentren.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getReisezentrenQueryKey>
  >({
    queryKey: getReisezentrenQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reisezentren.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useReisezentren<
  TData = Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reisezentren.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reisezentren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReisezentrenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReisezentren<
  TData = Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reisezentren.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reisezentren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReisezentrenQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getReisezentrenLocLatLonQueryKey(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
) {
  return ['reisezentren', '/reisezentren/loc/{lat}/{lon}', params, params2] as const
}

export function getReisezentrenLocLatLonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReisezentrenLocLatLonQueryKey>
  >({
    queryKey: getReisezentrenLocLatLonQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reisezentren
        .loc(params)(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReisezentrenLocLatLon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenLocLatLonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReisezentrenLocLatLonQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReisezentrenLocLatLon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenLocLatLonQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReisezentrenLocLatLonQueryOptions<TData, TError>(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReisezentrenLocLatLonDistQueryKey(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0],
) {
  return ['reisezentren', '/reisezentren/loc/{lat}/{lon}/{dist}', params, params2, params3] as const
}

export function getReisezentrenLocLatLonDistQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReisezentrenLocLatLonDistQueryKey>
  >({
    queryKey: getReisezentrenLocLatLonDistQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.reisezentren
        .loc(params)(params2)(params3)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReisezentrenLocLatLonDist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenLocLatLonDistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getReisezentrenLocLatLonDistQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseReisezentrenLocLatLonDist<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren.loc>[0],
  params2: Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenLocLatLonDistQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getReisezentrenLocLatLonDistQueryOptions<TData, TError>(
        params,
        params2,
        params3,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getReisezentrenIdQueryKey(params: Parameters<typeof client.reisezentren>[0]) {
  return ['reisezentren', '/reisezentren/{id}', params] as const
}

export function getReisezentrenIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren>[0],
  options?: Parameters<ReturnType<typeof client.reisezentren>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getReisezentrenIdQueryKey>
  >({
    queryKey: getReisezentrenIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client
        .reisezentren(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useReisezentrenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reisezentren>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getReisezentrenIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseReisezentrenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.reisezentren>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getReisezentrenIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reisezentren>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getReisezentrenIdQueryOptions<TData, TError>(params, clientOptions), ...queryOptions },
    queryClient,
  )
}
