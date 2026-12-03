import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetweatherzipcodeKey() {
  return ['getweatherzipcode'] as const
}

export function getGetweatherzipcodeQueryKey(
  options: Parameters<typeof client.getweatherzipcode.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getweatherzipcode', '/getweatherzipcode', keyArgs] as const
}

export function getGetweatherzipcodeQueryOptions(
  options: Parameters<typeof client.getweatherzipcode.get>[0],
) {
  return {
    queryKey: getGetweatherzipcodeQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getweatherzipcode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetweatherzipcode<
  TData = Extract<
    Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweatherzipcode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getGetweatherzipcodeQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweatherzipcode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetweatherzipcodeQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getweatherzipcode.get({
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
