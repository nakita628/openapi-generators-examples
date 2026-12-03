import { injectQuery, queryOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions } from '@tanstack/angular-query'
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

export function injectFoodBrandedBarcodePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['barcode.php']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFoodBrandedBarcodePhpQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectFoodBrandedNamePhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['name.php']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFoodBrandedNamePhpQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectFoodBrandedSearchPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.branded)['search.php']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getFoodBrandedSearchPhpQueryOptions<TData, TError>(clientOptions), ...query }
  })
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

export function injectFoodIngredientSearchPhp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.food.ingredient)['search.php']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getFoodIngredientSearchPhpQueryOptions<TData, TError>(clientOptions), ...query }
  })
}
