import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetaddressmatchKey() {
  return ['getaddressmatch'] as const
}

export function getGetaddressmatchQueryKey(
  options: Parameters<typeof client.getaddressmatch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getaddressmatch', '/getaddressmatch', keyArgs] as const
}

export function getGetaddressmatchQueryOptions(
  options: Parameters<typeof client.getaddressmatch.get>[0],
) {
  return {
    queryKey: getGetaddressmatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getaddressmatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetaddressmatch<
  TData = Extract<Awaited<ReturnType<typeof client.getaddressmatch.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getaddressmatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getaddressmatch.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getaddressmatch.get>>, { error: null }>['data'],
          ReturnType<typeof getGetaddressmatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getaddressmatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetaddressmatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getaddressmatch.get({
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
