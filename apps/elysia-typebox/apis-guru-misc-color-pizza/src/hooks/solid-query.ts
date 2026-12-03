import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getListsKey() {
  return ['lists'] as const
}

export function getNamesKey() {
  return ['names'] as const
}

export function getSwatchKey() {
  return ['swatch'] as const
}

export function getIndexQueryKey() {
  return ['', '/'] as const
}

export function getIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(options?: Parameters<typeof client.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getIndexQueryKey>
  >({
    queryKey: getIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createIndex<
  TData = Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getListsIndexQueryKey() {
  return ['lists', '/lists/'] as const
}

export function getListsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getListsIndexQueryKey>
  >({
    queryKey: getListsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createListsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.lists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getListsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.lists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getListsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNamesIndexQueryKey() {
  return ['names', '/names/'] as const
}

export function getNamesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.get>>['error'], null>,
>(options?: Parameters<typeof client.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNamesIndexQueryKey>
  >({
    queryKey: getNamesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.names.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNamesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.names.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getNamesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getSwatchIndexQueryKey(options: Parameters<typeof client.swatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['swatch', '/swatch/', keyArgs] as const
}

export function getSwatchIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.swatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.swatch.get>>['error'], null>,
>(options: Parameters<typeof client.swatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.swatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSwatchIndexQueryKey>
  >({
    queryKey: getSwatchIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.swatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSwatchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.swatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.swatch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.swatch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSwatchIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.swatch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getSwatchIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
