import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetfullnameparsedmatchKey() {
  return ['getfullnameparsedmatch'] as const
}

export function getGetfullnameparsedmatchQueryKey(
  options: Parameters<typeof client.getfullnameparsedmatch.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getfullnameparsedmatch', '/getfullnameparsedmatch', keyArgs] as const
}

export function getGetfullnameparsedmatchQueryOptions(
  options: Parameters<typeof client.getfullnameparsedmatch.get>[0],
) {
  return {
    queryKey: getGetfullnameparsedmatchQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getfullnameparsedmatch.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetfullnameparsedmatch<
  TData = Extract<
    Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getfullnameparsedmatch.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetfullnameparsedmatchQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getfullnameparsedmatch.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetfullnameparsedmatchQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getfullnameparsedmatch.get({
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
