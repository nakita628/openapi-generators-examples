import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getCountryKey() {
  return ['{country}'] as const
}

export function getCountryQueryKey(params: Parameters<typeof client>[0]) {
  return ['{country}', '/{country}', params] as const
}

export function getCountryQueryOptions<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(params: Parameters<typeof client>[0], options?: Parameters<ReturnType<typeof client>['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getCountryQueryKey>
  >({
    queryKey: getCountryQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCountry<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getCountryQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCountryQueryOptions<TData, TError>(params(), clientOptions), ...query }
  }, queryClient)
}

export function getCountryRegionQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{country}', '/{country}/{region}', params, params2] as const
}

export function getCountryRegionQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCountryRegionQueryKey>
  >({
    queryKey: getCountryRegionQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCountryRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCountryRegionQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCountryRegionQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getCountryRegionDistrictQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
) {
  return ['{country}', '/{country}/{region}/{district}', params, params2, params3] as const
}

export function getCountryRegionDistrictQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCountryRegionDistrictQueryKey>
  >({
    queryKey: getCountryRegionDistrictQueryKey(params, params2, params3),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)(params3).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCountryRegionDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCountryRegionDistrictQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCountryRegionDistrictQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCountryRegionDistrictWardQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
) {
  return [
    '{country}',
    '/{country}/{region}/{district}/{ward}',
    params,
    params2,
    params3,
    params4,
  ] as const
}

export function getCountryRegionDistrictWardQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCountryRegionDistrictWardQueryKey>
  >({
    queryKey: getCountryRegionDistrictWardQueryKey(params, params2, params3, params4),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)(params3)(params4).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCountryRegionDistrictWard<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCountryRegionDistrictWardQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCountryRegionDistrictWardQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getCountryRegionDistrictWardStreetQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  params5: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>[0],
) {
  return [
    '{country}',
    '/{country}/{region}/{district}/{ward}/{street}',
    params,
    params2,
    params3,
    params4,
    params5,
  ] as const
}

export function getCountryRegionDistrictWardStreetQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  params5: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>[0],
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCountryRegionDistrictWardStreetQueryKey>
  >({
    queryKey: getCountryRegionDistrictWardStreetQueryKey(
      params,
      params2,
      params3,
      params4,
      params5,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2)(params3)(params4)(params5).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCountryRegionDistrictWardStreet<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  params3: () => Parameters<ReturnType<ReturnType<typeof client>>>[0],
  params4: () => Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0],
  params5: () => Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCountryRegionDistrictWardStreetQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCountryRegionDistrictWardStreetQueryOptions<TData, TError>(
        params(),
        params2(),
        params3(),
        params4(),
        params5(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}
