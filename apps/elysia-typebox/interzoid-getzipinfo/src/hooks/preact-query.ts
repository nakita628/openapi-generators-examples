import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getGetzipcodeinfoQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>['error'], null>,
>(options: Parameters<typeof client.getzipcodeinfo.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetzipcodeinfoQueryKey>
  >({
    queryKey: getGetzipcodeinfoQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getzipcodeinfo.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetzipcodeinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetzipcodeinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getzipcodeinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetzipcodeinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetzipcodeinfo<
  TData = Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getzipcodeinfo.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetzipcodeinfoQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getzipcodeinfo.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetzipcodeinfoQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
