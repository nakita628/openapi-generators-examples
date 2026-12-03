import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getReisezentrenKey() {
  return ['reisezentren'] as const
}

export function getReisezentrenQueryKey(options?: Parameters<typeof client.reisezentren.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['reisezentren', '/reisezentren', keyArgs] as const
}

export function getReisezentrenQueryOptions(
  options?: Parameters<typeof client.reisezentren.get>[0],
) {
  return {
    queryKey: getReisezentrenQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reisezentren.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useReisezentren<
  TData = Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.reisezentren.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.reisezentren.get>>, { error: null }>['data'],
          ReturnType<typeof getReisezentrenQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.reisezentren.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getReisezentrenQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reisezentren.get({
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

export function getReisezentrenLocLatLonQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren.loc>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reisezentren.loc>>[0]>,
) {
  return [
    'reisezentren',
    '/reisezentren/loc/{lat}/{lon}',
    toValue(params),
    toValue(params2),
  ] as const
}

export function getReisezentrenLocLatLonQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren.loc>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reisezentren.loc>>[0]>,
  options?: Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>[0],
) {
  return {
    queryKey: computed(() => getReisezentrenLocLatLonQueryKey(params, params2)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reisezentren
        .loc(toValue(params))(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren.loc>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reisezentren.loc>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReisezentrenLocLatLonQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReisezentrenLocLatLonQueryKey(params, params2)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reisezentren
          .loc(toValue(params))(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReisezentrenLocLatLonDistQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren.loc>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reisezentren.loc>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0]>,
) {
  return [
    'reisezentren',
    '/reisezentren/loc/{lat}/{lon}/{dist}',
    toValue(params),
    toValue(params2),
    toValue(params3),
  ] as const
}

export function getReisezentrenLocLatLonDistQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren.loc>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reisezentren.loc>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0]>,
  options?: Parameters<
    ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getReisezentrenLocLatLonDistQueryKey(params, params2, params3)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.reisezentren
        .loc(toValue(params))(toValue(params2))(toValue(params3))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren.loc>[0]>,
  params2: MaybeRefOrGetter<Parameters<ReturnType<typeof client.reisezentren.loc>>[0]>,
  params3: MaybeRefOrGetter<Parameters<ReturnType<ReturnType<typeof client.reisezentren.loc>>>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<ReturnType<typeof client.reisezentren.loc>>>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getReisezentrenLocLatLonDistQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getReisezentrenLocLatLonDistQueryKey(params, params2, params3)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.reisezentren
          .loc(toValue(params))(toValue(params2))(toValue(params3))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getReisezentrenIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren>[0]>,
) {
  return ['reisezentren', '/reisezentren/{id}', toValue(params)] as const
}

export function getReisezentrenIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren>[0]>,
  options?: Parameters<ReturnType<typeof client.reisezentren>['get']>[0],
) {
  return {
    queryKey: computed(() => getReisezentrenIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .reisezentren(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<typeof client.reisezentren>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.reisezentren>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getReisezentrenIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.reisezentren>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getReisezentrenIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .reisezentren(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
