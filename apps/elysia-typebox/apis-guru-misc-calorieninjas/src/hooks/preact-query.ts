import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1NutritionQueryKey(options: Parameters<typeof client.v1.nutrition.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/nutrition', keyArgs] as const
}

export function getV1NutritionQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.nutrition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.nutrition.get>>['error'], null>,
>(options: Parameters<typeof client.v1.nutrition.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.nutrition.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1NutritionQueryKey>
  >({
    queryKey: getV1NutritionQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.nutrition.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1Nutrition<
  TData = Extract<Awaited<ReturnType<typeof client.v1.nutrition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.nutrition.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.nutrition.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NutritionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.nutrition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1NutritionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1Nutrition<
  TData = Extract<Awaited<ReturnType<typeof client.v1.nutrition.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.nutrition.get>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<Awaited<ReturnType<typeof client.v1.nutrition.get>>, { error: null }>['data'],
        TError,
        TData,
        ReturnType<typeof getV1NutritionQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<typeof client.v1.nutrition.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1NutritionQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
