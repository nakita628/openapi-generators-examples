import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getHealthKey() {
  return ['health'] as const
}

export function getV1Key() {
  return ['v1'] as const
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

export function getHealthQueryKey() {
  return ['health', '/health'] as const
}

export function getHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(options?: Parameters<typeof client.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getHealthQueryKey>
  >({
    queryKey: getHealthQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createHealth<
  TData = Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1DocsIndexQueryKey() {
  return ['v1', '/v1/docs/'] as const
}

export function getV1DocsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.docs.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.docs.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.docs.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1DocsIndexQueryKey>
  >({
    queryKey: getV1DocsIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.docs.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1DocsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v1.docs.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.docs.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.docs.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1DocsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.docs.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1DocsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1IndexQueryKey() {
  return ['v1', '/v1/'] as const
}

export function getV1IndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1IndexQueryKey>
  >({
    queryKey: getV1IndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Index<
  TData = Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1IndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1IndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1NamesIndexQueryKey() {
  return ['v1', '/v1/names/'] as const
}

export function getV1NamesIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.names.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.names.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.names.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NamesIndexQueryKey>
  >({
    queryKey: getV1NamesIndexQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.names.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1NamesIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v1.names.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.names.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.names.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1NamesIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.names.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1NamesIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1ListsIndexQueryKey(options?: Parameters<typeof client.v1.lists.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/lists/', keyArgs] as const
}

export function getV1ListsIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.lists.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.lists.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.lists.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1ListsIndexQueryKey>
  >({
    queryKey: getV1ListsIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.lists.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1ListsIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v1.lists.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.lists.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.lists.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1ListsIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.lists.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1ListsIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1SwatchIndexQueryKey(options: Parameters<typeof client.v1.swatch.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/swatch/', keyArgs] as const
}

export function getV1SwatchIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.swatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.swatch.get>>['error'], null>,
>(options: Parameters<typeof client.v1.swatch.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.swatch.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SwatchIndexQueryKey>
  >({
    queryKey: getV1SwatchIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.swatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1SwatchIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v1.swatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.swatch.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.swatch.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1SwatchIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.swatch.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1SwatchIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
