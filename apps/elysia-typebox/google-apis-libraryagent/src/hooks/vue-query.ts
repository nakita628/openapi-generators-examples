import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1ShelvesQueryKey(options?: Parameters<typeof client.v1.shelves.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/shelves', keyArgs] as const
}

export function getV1ShelvesQueryOptions(options?: Parameters<typeof client.v1.shelves.get>[0]) {
  return {
    queryKey: getV1ShelvesQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.shelves.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1Shelves<
  TData = Extract<Awaited<ReturnType<typeof client.v1.shelves.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.shelves.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.shelves.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.shelves.get>>, { error: null }>['data'],
          ReturnType<typeof getV1ShelvesQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.shelves.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1ShelvesQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.shelves.get({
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

export function getV1NameQueryKey(params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>) {
  return ['v1', '/v1/{name}', toValue(params)] as const
}

export function getV1NameQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['get']>[0],
) {
  return {
    queryKey: computed(() => getV1NameQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1Name<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1NameQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1NameQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getV1ParentBooksQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['books']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/{parent}/books', toValue(params), keyArgs] as const
}

export function getV1ParentBooksQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: Parameters<ReturnType<typeof client.v1>['books']['get']>[0],
) {
  return {
    queryKey: computed(() => getV1ParentBooksQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .v1(toValue(params))
        .books.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useV1ParentBooks<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1>['books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1>['books']['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.v1>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['books']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1>['books']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getV1ParentBooksQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1>['books']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getV1ParentBooksQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .v1(toValue(params))
          .books.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
