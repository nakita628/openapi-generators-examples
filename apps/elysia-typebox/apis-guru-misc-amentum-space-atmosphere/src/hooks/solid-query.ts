import { createQuery, queryOptions } from '@tanstack/solid-query'
import type { UndefinedInitialDataOptions, QueryClient } from '@tanstack/solid-query'
import { client } from '../lib'

export function getJb2008Key() {
  return ['jb2008'] as const
}

export function getNrlmsise00Key() {
  return ['nrlmsise00'] as const
}

export function getWamIpeKey() {
  return ['wam-ipe'] as const
}

export function getJb2008QueryKey(options: Parameters<typeof client.jb2008.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['jb2008', '/jb2008', keyArgs] as const
}

export function getJb2008QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.jb2008.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jb2008.get>>['error'], null>,
>(options: Parameters<typeof client.jb2008.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.jb2008.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getJb2008QueryKey>
  >({
    queryKey: getJb2008QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.jb2008.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createJb2008<
  TData = Extract<Awaited<ReturnType<typeof client.jb2008.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jb2008.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.jb2008.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getJb2008QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.jb2008.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getJb2008QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getNrlmsise00QueryKey(options: Parameters<typeof client.nrlmsise00.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nrlmsise00', '/nrlmsise00', keyArgs] as const
}

export function getNrlmsise00QueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.nrlmsise00.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nrlmsise00.get>>['error'], null>,
>(options: Parameters<typeof client.nrlmsise00.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.nrlmsise00.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getNrlmsise00QueryKey>
  >({
    queryKey: getNrlmsise00QueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.nrlmsise00.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createNrlmsise00<
  TData = Extract<Awaited<ReturnType<typeof client.nrlmsise00.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nrlmsise00.get>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.nrlmsise00.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getNrlmsise00QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nrlmsise00.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getNrlmsise00QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getWamIpeQueryKey(options: Parameters<(typeof client)['wam-ipe']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wam-ipe', '/wam-ipe', keyArgs] as const
}

export function getWamIpeQueryOptions<
  TData = Extract<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>['error'], null>,
>(options: Parameters<(typeof client)['wam-ipe']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getWamIpeQueryKey>
  >({
    queryKey: getWamIpeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['wam-ipe'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createWamIpe<
  TData = Extract<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getWamIpeQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['wam-ipe']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getWamIpeQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}
