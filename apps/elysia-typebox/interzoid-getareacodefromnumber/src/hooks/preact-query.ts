import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGetareacodefromnumberKey() {
  return ['getareacodefromnumber'] as const
}

export function getGetareacodefromnumberQueryKey(
  options: Parameters<typeof client.getareacodefromnumber.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['getareacodefromnumber', '/getareacodefromnumber', keyArgs] as const
}

export function getGetareacodefromnumberQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacodefromnumber.get>>['error'], null>,
>(options: Parameters<typeof client.getareacodefromnumber.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.getareacodefromnumber.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getGetareacodefromnumberQueryKey>
  >({
    queryKey: getGetareacodefromnumberQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.getareacodefromnumber.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useGetareacodefromnumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacodefromnumber.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetareacodefromnumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getareacodefromnumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getGetareacodefromnumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseGetareacodefromnumber<
  TData = Extract<
    Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.getareacodefromnumber.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<typeof client.getareacodefromnumber.get>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getGetareacodefromnumberQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.getareacodefromnumber.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getGetareacodefromnumberQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
