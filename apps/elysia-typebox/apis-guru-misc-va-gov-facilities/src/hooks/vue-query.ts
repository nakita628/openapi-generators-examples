import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getFacilitiesKey() {
  return ['facilities'] as const
}

export function getIdsKey() {
  return ['ids'] as const
}

export function getNearbyKey() {
  return ['nearby'] as const
}

export function getFacilitiesQueryKey(options?: Parameters<typeof client.facilities.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['facilities', '/facilities', keyArgs] as const
}

export function getFacilitiesQueryOptions(options?: Parameters<typeof client.facilities.get>[0]) {
  return {
    queryKey: getFacilitiesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.facilities.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFacilities<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.facilities.get>>, { error: null }>['data'],
          ReturnType<typeof getFacilitiesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.facilities.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFacilitiesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.facilities.get({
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

export function getFacilitiesAllQueryKey() {
  return ['facilities', '/facilities/all'] as const
}

export function getFacilitiesAllQueryOptions(
  options: Parameters<typeof client.facilities.all.get>[0],
) {
  return {
    queryKey: getFacilitiesAllQueryKey(),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.facilities.all.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useFacilitiesAll<
  TData = Extract<Awaited<ReturnType<typeof client.facilities.all.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.facilities.all.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.facilities.all.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.facilities.all.get>>, { error: null }>['data'],
          ReturnType<typeof getFacilitiesAllQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.facilities.all.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFacilitiesAllQueryKey(),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.facilities.all.get({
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

export function getFacilitiesIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.facilities>[0]>,
) {
  return ['facilities', '/facilities/{id}', toValue(params)] as const
}

export function getFacilitiesIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.facilities>[0]>,
  options?: Parameters<ReturnType<typeof client.facilities>['get']>[0],
) {
  return {
    queryKey: computed(() => getFacilitiesIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .facilities(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useFacilitiesId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.facilities>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.facilities>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFacilitiesIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.facilities>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getFacilitiesIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .facilities(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getIdsQueryKey(options?: Parameters<typeof client.ids.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ids', '/ids', keyArgs] as const
}

export function getIdsQueryOptions(options?: Parameters<typeof client.ids.get>[0]) {
  return {
    queryKey: getIdsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ids.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useIds<
  TData = Extract<Awaited<ReturnType<typeof client.ids.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ids.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ids.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ids.get>>, { error: null }>['data'],
          ReturnType<typeof getIdsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.ids.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getIdsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ids.get({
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

export function getNearbyQueryKey(options?: Parameters<typeof client.nearby.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nearby', '/nearby', keyArgs] as const
}

export function getNearbyQueryOptions(options?: Parameters<typeof client.nearby.get>[0]) {
  return {
    queryKey: getNearbyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nearby.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNearby<
  TData = Extract<Awaited<ReturnType<typeof client.nearby.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nearby.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nearby.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nearby.get>>, { error: null }>['data'],
          ReturnType<typeof getNearbyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.nearby.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNearbyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nearby.get({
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
