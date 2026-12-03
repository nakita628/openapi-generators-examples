import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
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

export function createReisezentren<
  TData = Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reisezentren.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getReisezentrenQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reisezentren.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReisezentrenQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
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

export function createReisezentrenLocLatLon<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.reisezentren.loc>[0],
  params2: () => Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReisezentrenLocLatLonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReisezentrenLocLatLonQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createReisezentrenLocLatLonDist<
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
  params: () => Parameters<typeof client.reisezentren.loc>[0],
  params2: () => Parameters<ReturnType<typeof client.reisezentren.loc>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReisezentrenLocLatLonDistQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getReisezentrenLocLatLonDistQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createReisezentrenId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.reisezentren>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getReisezentrenIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reisezentren>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getReisezentrenIdQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}
