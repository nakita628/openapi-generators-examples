import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getJb2008QueryOptions(options: Parameters<typeof client.jb2008.get>[0]) {
  return {
    queryKey: getJb2008QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.jb2008.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useJb2008<
  TData = Extract<Awaited<ReturnType<typeof client.jb2008.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.jb2008.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.jb2008.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.jb2008.get>>, { error: null }>['data'],
          ReturnType<typeof getJb2008QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.jb2008.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getJb2008QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.jb2008.get({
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

export function getNrlmsise00QueryKey(options: Parameters<typeof client.nrlmsise00.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['nrlmsise00', '/nrlmsise00', keyArgs] as const
}

export function getNrlmsise00QueryOptions(options: Parameters<typeof client.nrlmsise00.get>[0]) {
  return {
    queryKey: getNrlmsise00QueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.nrlmsise00.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useNrlmsise00<
  TData = Extract<Awaited<ReturnType<typeof client.nrlmsise00.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.nrlmsise00.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.nrlmsise00.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.nrlmsise00.get>>, { error: null }>['data'],
          ReturnType<typeof getNrlmsise00QueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.nrlmsise00.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getNrlmsise00QueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.nrlmsise00.get({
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

export function getWamIpeQueryKey(options: Parameters<(typeof client)['wam-ipe']['get']>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['wam-ipe', '/wam-ipe', keyArgs] as const
}

export function getWamIpeQueryOptions(options: Parameters<(typeof client)['wam-ipe']['get']>[0]) {
  return {
    queryKey: getWamIpeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['wam-ipe'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useWamIpe<
  TData = Extract<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<(typeof client)['wam-ipe']['get']>>, { error: null }>['data'],
          ReturnType<typeof getWamIpeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client)['wam-ipe']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getWamIpeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['wam-ipe'].get({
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
