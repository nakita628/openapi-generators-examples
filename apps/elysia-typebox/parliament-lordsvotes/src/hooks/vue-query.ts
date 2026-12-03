import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getDataKey() {
  return ['data'] as const
}

export function getDataDivisionsGroupedbypartyQueryKey(
  options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/groupedbyparty', keyArgs] as const
}

export function getDataDivisionsGroupedbypartyQueryOptions(
  options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0],
) {
  return {
    queryKey: getDataDivisionsGroupedbypartyQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.Divisions.groupedbyparty.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataDivisionsGroupedbyparty<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.groupedbyparty.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataDivisionsGroupedbypartyQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.groupedbyparty.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataDivisionsGroupedbypartyQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.Divisions.groupedbyparty.get({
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

export function getDataDivisionsMembervotingQueryKey(
  options: Parameters<typeof client.data.Divisions.membervoting.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/membervoting', keyArgs] as const
}

export function getDataDivisionsMembervotingQueryOptions(
  options: Parameters<typeof client.data.Divisions.membervoting.get>[0],
) {
  return {
    queryKey: getDataDivisionsMembervotingQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.Divisions.membervoting.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataDivisionsMembervoting<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.membervoting.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataDivisionsMembervotingQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.data.Divisions.membervoting.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataDivisionsMembervotingQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.Divisions.membervoting.get({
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

export function getDataDivisionsSearchQueryKey(
  options?: Parameters<typeof client.data.Divisions.search.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/search', keyArgs] as const
}

export function getDataDivisionsSearchQueryOptions(
  options?: Parameters<typeof client.data.Divisions.search.get>[0],
) {
  return {
    queryKey: getDataDivisionsSearchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.Divisions.search.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataDivisionsSearch<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.data.Divisions.search.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.search.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataDivisionsSearchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.search.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataDivisionsSearchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.Divisions.search.get({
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

export function getDataDivisionsSearchTotalResultsQueryKey(
  options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['data', '/data/Divisions/searchTotalResults', keyArgs] as const
}

export function getDataDivisionsSearchTotalResultsQueryOptions(
  options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0],
) {
  return {
    queryKey: getDataDivisionsSearchTotalResultsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data.Divisions.searchTotalResults.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useDataDivisionsSearchTotalResults<
  TData = Extract<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.data.Divisions.searchTotalResults.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataDivisionsSearchTotalResultsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.data.Divisions.searchTotalResults.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getDataDivisionsSearchTotalResultsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data.Divisions.searchTotalResults.get({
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

export function getDataDivisionsDivisionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.data.Divisions>[0]>,
) {
  return ['data', '/data/Divisions/{divisionId}', toValue(params)] as const
}

export function getDataDivisionsDivisionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.data.Divisions>[0]>,
  options?: Parameters<ReturnType<typeof client.data.Divisions>['get']>[0],
) {
  return {
    queryKey: computed(() => getDataDivisionsDivisionIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.data
        .Divisions(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useDataDivisionsDivisionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.data.Divisions>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.data.Divisions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDataDivisionsDivisionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.data.Divisions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getDataDivisionsDivisionIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.data
          .Divisions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
