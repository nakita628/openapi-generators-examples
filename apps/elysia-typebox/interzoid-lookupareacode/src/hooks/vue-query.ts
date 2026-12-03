import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetareacodeKey() {
  return ['getareacode'] as const
}

export function getGetareacodeQueryKey(options: Parameters<typeof client.getareacode.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getareacode', '/getareacode', keyArgs] as const
}

export function getGetareacodeQueryOptions(options: Parameters<typeof client.getareacode.get>[0]) {
  return {
    queryKey: getGetareacodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getareacode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetareacode<
  TData = Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getareacode.get>>, { error: null }>['data'],
          ReturnType<typeof getGetareacodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getareacode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetareacodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getareacode.get({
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
