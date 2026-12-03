import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1EmailFreeQueryKey(options: Parameters<typeof client.v1.email.free.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/email/free', keyArgs] as const
}

export function getV1EmailFreeQueryOptions(
  options: Parameters<typeof client.v1.email.free.get>[0],
) {
  return {
    queryKey: getV1EmailFreeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.v1.email.free.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useV1EmailFree<
  TData = Extract<Awaited<ReturnType<typeof client.v1.email.free.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.email.free.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.v1.email.free.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.v1.email.free.get>>, { error: null }>['data'],
          ReturnType<typeof getV1EmailFreeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.email.free.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getV1EmailFreeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.v1.email.free.get({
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
