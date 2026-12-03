import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getAboutKey() {
  return ['about'] as const
}

export function getEcKey() {
  return ['ec'] as const
}

export function getAboutQueryKey(options?: Parameters<typeof client.about.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['about', '/about', keyArgs] as const
}

export function getAboutQueryOptions(options?: Parameters<typeof client.about.get>[0]) {
  return {
    queryKey: getAboutQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.about.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useAbout<
  TData = Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.about.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.about.get>>, { error: null }>['data'],
          ReturnType<typeof getAboutQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.about.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getAboutQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.about.get({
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

export function getEcQueryKey(options: Parameters<typeof client.ec.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['ec', '/ec', keyArgs] as const
}

export function getEcQueryOptions(options: Parameters<typeof client.ec.get>[0]) {
  return {
    queryKey: getEcQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.ec.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useEc<
  TData = Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.ec.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.ec.get>>, { error: null }>['data'],
          ReturnType<typeof getEcQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.ec.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getEcQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.ec.get({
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
