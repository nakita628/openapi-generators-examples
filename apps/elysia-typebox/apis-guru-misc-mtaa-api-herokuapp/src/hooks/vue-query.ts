import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getCountryKey() {
  return ['{country}'] as const
}

export function getCountryQueryKey(params: MaybeRefOrGetter<Parameters<typeof client>[0]>) {
  return ['{country}', '/{country}', toValue(params)] as const
}

export function getCountryQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: Parameters<ReturnType<typeof client>['get']>[0],
) {
  return {
    queryKey: computed(() => getCountryQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountry<
  TData = Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<ReturnType<typeof client>['get']>>, { error: null }>['data'],
          ReturnType<typeof getCountryQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCountryQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params)).get({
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

export function getCountryRegionQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
) {
  return ['{country}', '/{country}/{region}', toValue(params), toValue(params2)] as const
}

export function getCountryRegionQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCountryRegionQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2)).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useCountryRegion<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCountryRegionQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCountryRegionQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2)).get({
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

export function getCountryRegionDistrictQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
) {
  return [
    '{country}',
    '/{country}/{region}/{district}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getCountryRegionDistrictQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>[0],
) {
  return {
    queryKey: computed(() => getCountryRegionDistrictQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))(toValue(params3)).get(
        { ...options, fetch: { ...options?.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
}

export function useCountryRegionDistrict<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getCountryRegionDistrictQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getCountryRegionDistrictQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))(
          toValue(params3),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCountryRegionDistrictWardQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
) {
  return [
    '{country}',
    '/{country}/{region}/{district}/{ward}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
  ] as const
}

export function getCountryRegionDistrictWardQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
  options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getCountryRegionDistrictWardQueryKey(params, params2, params3, params4),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))(toValue(params3))(
        toValue(params4),
      ).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCountryRegionDistrictWard<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCountryRegionDistrictWardQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCountryRegionDistrictWardQueryKey(params, params2, params3, params4),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))(toValue(params3))(
          toValue(params4),
        ).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getCountryRegionDistrictWardStreetQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>[0]
  >,
) {
  return [
    '{country}',
    '/{country}/{region}/{district}/{ward}/{street}',
    toValue(params),
    toValue(params2),
    toValue(params3),
    toValue(params4),
    toValue(params5),
  ] as const
}

export function getCountryRegionDistrictWardStreetQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>[0]
  >,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCountryRegionDistrictWardStreetQueryKey(params, params2, params3, params4, params5),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client(toValue(params))(toValue(params2))(toValue(params3))(
        toValue(params4),
      )(toValue(params5)).get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useCountryRegionDistrictWardStreet<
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
  params: MaybeRefOrGetter<Parameters<typeof client>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client>>>[0]>,
  params4: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<ReturnType<typeof client>>>>[0]>,
  params5: MaybeRefOrGetter<
    Parameters<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCountryRegionDistrictWardStreetQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<ReturnType<ReturnType<typeof client>>>>>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() =>
        getCountryRegionDistrictWardStreetQueryKey(params, params2, params3, params4, params5),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client(toValue(params))(toValue(params2))(toValue(params3))(
          toValue(params4),
        )(toValue(params5)).get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
