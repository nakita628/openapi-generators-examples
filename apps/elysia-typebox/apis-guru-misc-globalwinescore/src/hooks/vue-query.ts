import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGlobalwinescoresKey() {
  return ['globalwinescores'] as const
}

export function getGlobalwinescoresIndexQueryKey(
  options?: Parameters<typeof client.globalwinescores.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['globalwinescores', '/globalwinescores/', keyArgs] as const
}

export function getGlobalwinescoresIndexQueryOptions(
  options?: Parameters<typeof client.globalwinescores.get>[0],
) {
  return {
    queryKey: getGlobalwinescoresIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.globalwinescores.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGlobalwinescoresIndex<
  TData = Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.globalwinescores.get>>, { error: null }>['data'],
          ReturnType<typeof getGlobalwinescoresIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.globalwinescores.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGlobalwinescoresIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.globalwinescores.get({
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

export function getGlobalwinescoresLatestIndexQueryKey(
  options?: Parameters<typeof client.globalwinescores.latest.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['globalwinescores', '/globalwinescores/latest/', keyArgs] as const
}

export function getGlobalwinescoresLatestIndexQueryOptions(
  options?: Parameters<typeof client.globalwinescores.latest.get>[0],
) {
  return {
    queryKey: getGlobalwinescoresLatestIndexQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.globalwinescores.latest.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGlobalwinescoresLatestIndex<
  TData = Extract<
    Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalwinescores.latest.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.globalwinescores.latest.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGlobalwinescoresLatestIndexQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.globalwinescores.latest.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGlobalwinescoresLatestIndexQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.globalwinescores.latest.get({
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
