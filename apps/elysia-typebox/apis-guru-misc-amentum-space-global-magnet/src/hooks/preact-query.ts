import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getMagneticFieldKey() {
  return ['magnetic_field'] as const
}

export function getMagneticFieldQueryKey(options: Parameters<typeof client.magnetic_field.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['magnetic_field', '/magnetic_field', keyArgs] as const
}

export function getMagneticFieldQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magnetic_field.get>>['error'], null>,
>(options: Parameters<typeof client.magnetic_field.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getMagneticFieldQueryKey>
  >({
    queryKey: getMagneticFieldQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.magnetic_field.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useMagneticField<
  TData = Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magnetic_field.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMagneticFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.magnetic_field.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getMagneticFieldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseMagneticField<
  TData = Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.magnetic_field.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.magnetic_field.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getMagneticFieldQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.magnetic_field.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getMagneticFieldQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
