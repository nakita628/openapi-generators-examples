import { useQuery } from '@tanstack/vue-query'
import type { UseQueryOptions, QueryFunctionContext, QueryClient } from '@tanstack/vue-query'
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

export function getFoodBrandedBarcodePhpQueryOptions(
  options: Parameters<(typeof client.food.branded)['barcode.php']['get']>[0],
) {
  return {
    queryKey: getFoodBrandedBarcodePhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.branded['barcode.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodBrandedBarcodePhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.branded)['barcode.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodBrandedBarcodePhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.branded['barcode.php'].get({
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

export function getFoodBrandedNamePhpQueryKey(
  options: Parameters<(typeof client.food.branded)['name.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/branded/name.php', keyArgs] as const
}

export function getFoodBrandedNamePhpQueryOptions(
  options: Parameters<(typeof client.food.branded)['name.php']['get']>[0],
) {
  return {
    queryKey: getFoodBrandedNamePhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.branded['name.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodBrandedNamePhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.branded)['name.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodBrandedNamePhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.branded['name.php'].get({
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

export function getFoodBrandedSearchPhpQueryKey(
  options?: Parameters<(typeof client.food.branded)['search.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/branded/search.php', keyArgs] as const
}

export function getFoodBrandedSearchPhpQueryOptions(
  options?: Parameters<(typeof client.food.branded)['search.php']['get']>[0],
) {
  return {
    queryKey: getFoodBrandedSearchPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.branded['search.php'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodBrandedSearchPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.food.branded)['search.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodBrandedSearchPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.branded['search.php'].get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFoodIngredientSearchPhpQueryKey(
  options: Parameters<(typeof client.food.ingredient)['search.php']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['food', '/food/ingredient/search.php', keyArgs] as const
}

export function getFoodIngredientSearchPhpQueryOptions(
  options: Parameters<(typeof client.food.ingredient)['search.php']['get']>[0],
) {
  return {
    queryKey: getFoodIngredientSearchPhpQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.food.ingredient['search.php'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFoodIngredientSearchPhpQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.food.ingredient)['search.php']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: getFoodIngredientSearchPhpQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.food.ingredient['search.php'].get({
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
