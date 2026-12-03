import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGlobalpageloadKey() {
  return ['globalpageload'] as const
}

export function getGlobalpageloadQueryKey(
  options: Parameters<typeof client.globalpageload.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['globalpageload', '/globalpageload', keyArgs] as const
}

export function getGlobalpageloadQueryOptions(
  options: Parameters<typeof client.globalpageload.get>[0],
) {
  return {
    queryKey: getGlobalpageloadQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.globalpageload.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGlobalpageload<
  TData = Extract<Awaited<ReturnType<typeof client.globalpageload.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.globalpageload.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.globalpageload.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.globalpageload.get>>, { error: null }>['data'],
          ReturnType<typeof getGlobalpageloadQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.globalpageload.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGlobalpageloadQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.globalpageload.get({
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
