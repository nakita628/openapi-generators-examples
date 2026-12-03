import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetweatherKey() {
  return ['getweather'] as const
}

export function getGetweatherQueryKey(options: Parameters<typeof client.getweather.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getweather', '/getweather', keyArgs] as const
}

export function getGetweatherQueryOptions(options: Parameters<typeof client.getweather.get>[0]) {
  return {
    queryKey: getGetweatherQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getweather.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetweather<
  TData = Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweather.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getweather.get>>, { error: null }>['data'],
          ReturnType<typeof getGetweatherQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweather.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetweatherQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getweather.get({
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
