import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
import { client } from '../lib'

export function getGetzipcodeinfoKey() {
  return ['getzipcodeinfo'] as const
}

export function getGetzipcodeinfoQueryKey(
  options: Parameters<typeof client.getzipcodeinfo.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getzipcodeinfo', '/getzipcodeinfo', keyArgs] as const
}

export function getGetzipcodeinfoQueryOptions(
  options: Parameters<typeof client.getzipcodeinfo.get>[0],
) {
  return {
    queryKey: getGetzipcodeinfoQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.getzipcodeinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useGetzipcodeinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
          TError,
          TData,
          Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
          ReturnType<typeof getGetzipcodeinfoQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getzipcodeinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getGetzipcodeinfoQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.getzipcodeinfo.get({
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
