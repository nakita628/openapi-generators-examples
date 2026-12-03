import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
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

export function getGetweatherzipcodeQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweatherzipcode.get>>['error'], null>,
>(options: Parameters<typeof client.getweatherzipcode.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getweatherzipcode.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetweatherzipcodeQueryKey>
  >({
    queryKey: getGetweatherzipcodeQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getweatherzipcode.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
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
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getweatherzipcode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetweatherzipcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweatherzipcode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetweatherzipcodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetweatherzipcode<
  TData = Extract<
    Awaited<ReturnType<typeof client.getweatherzipcode.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getweatherzipcode.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.getweatherzipcode.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getGetweatherzipcodeQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getweatherzipcode.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetweatherzipcodeQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
