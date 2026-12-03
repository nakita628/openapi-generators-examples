import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetemailinfoKey() {
  return ['getemailinfo'] as const
}

export function getGetemailinfoQueryKey(options: Parameters<typeof client.getemailinfo.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getemailinfo', '/getemailinfo', keyArgs] as const
}

export function getGetemailinfoQueryOptions(
  options: Parameters<typeof client.getemailinfo.get>[0],
) {
  return {
    queryKey: getGetemailinfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getemailinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetemailinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getemailinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getemailinfo.get>>, { error: null }>['data'],
          ReturnType<typeof getGetemailinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getemailinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetemailinfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getemailinfo.get({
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
