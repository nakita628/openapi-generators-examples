import { useQuery, useSuspenseQuery, queryOptions } from '@tanstack/preact-query'
import type { UseQueryOptions, UseSuspenseQueryOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getFoodKey() {
  return ['food'] as const
}

export function getFoodBrandedBarcodePhpQueryKey(
  options: Parameters<(typeof client.food.branded)['barcode.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/branded/barcode.php', keyArgs] as const
}

export function getFoodBrandedBarcodePhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.food.branded)['barcode.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodBrandedBarcodePhpQueryKey>
  >({
    queryKey: getFoodBrandedBarcodePhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.branded['barcode.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodBrandedBarcodePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodBrandedBarcodePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.branded)['barcode.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodBrandedBarcodePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodBrandedBarcodePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodBrandedBarcodePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.branded)['barcode.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodBrandedBarcodePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodBrandedNamePhpQueryKey(
  options: Parameters<(typeof client.food.branded)['name.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/branded/name.php', keyArgs] as const
}

export function getFoodBrandedNamePhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.food.branded)['name.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodBrandedNamePhpQueryKey>
  >({
    queryKey: getFoodBrandedNamePhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.branded['name.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodBrandedNamePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodBrandedNamePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.branded)['name.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodBrandedNamePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodBrandedNamePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodBrandedNamePhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.branded)['name.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodBrandedNamePhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodBrandedSearchPhpQueryKey(
  options?: Parameters<(typeof client.food.branded)['search.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/branded/search.php', keyArgs] as const
}

export function getFoodBrandedSearchPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.food.branded)['search.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodBrandedSearchPhpQueryKey>
  >({
    queryKey: getFoodBrandedSearchPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.branded['search.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodBrandedSearchPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodBrandedSearchPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.food.branded)['search.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    { ...getFoodBrandedSearchPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodBrandedSearchPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodBrandedSearchPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.food.branded)['search.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    { ...getFoodBrandedSearchPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function getFoodIngredientSearchPhpQueryKey(
  options: Parameters<(typeof client.food.ingredient)['search.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredient/search.php', keyArgs] as const
}

export function getFoodIngredientSearchPhpQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.food.ingredient)['search.php']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFoodIngredientSearchPhpQueryKey>
  >({
    queryKey: getFoodIngredientSearchPhpQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.food.ingredient['search.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFoodIngredientSearchPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientSearchPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.ingredient)['search.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getFoodIngredientSearchPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseFoodIngredientSearchPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>['error'],
    null
  >,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFoodIngredientSearchPhpQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.ingredient)['search.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getFoodIngredientSearchPhpQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}
