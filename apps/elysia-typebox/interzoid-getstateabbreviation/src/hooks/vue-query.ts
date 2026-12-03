import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetstateabbreviationKey() {
  return ['getstateabbreviation'] as const
}

export function getGetstateabbreviationQueryKey(
  options: Parameters<typeof client.getstateabbreviation.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getstateabbreviation', '/getstateabbreviation', keyArgs] as const
}

export function getGetstateabbreviationQueryOptions(
  options: Parameters<typeof client.getstateabbreviation.get>[0],
) {
  return {
    queryKey: getGetstateabbreviationQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getstateabbreviation.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetstateabbreviation<
  TData = Extract<
    Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getstateabbreviation.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getstateabbreviation.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetstateabbreviationQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getstateabbreviation.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetstateabbreviationQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getstateabbreviation.get({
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
