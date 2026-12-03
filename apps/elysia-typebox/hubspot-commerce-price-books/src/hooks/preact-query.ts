import {
  useQuery,
  useSuspenseQuery,
  useMutation,
  queryOptions,
  mutationOptions,
} from '@tanstack/preact-query'
import type {
  UseQueryOptions,
  UseSuspenseQueryOptions,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/preact-query'
import { client } from '../lib'

export function getCommerceKey() {
  return ['commerce'] as const
}

export function getCommercePriceBooks202609PriceBooksQueryKey(
  options?: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/price-books/2026-09/price-books', keyArgs] as const
}

export function getCommercePriceBooks202609PriceBooksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePriceBooks202609PriceBooksQueryKey>
  >({
    queryKey: getCommercePriceBooks202609PriceBooksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']['price-books'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useCommercePriceBooks202609PriceBooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePriceBooks202609PriceBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.commerce)['price-books']['2026-09']['price-books']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommercePriceBooks202609PriceBooksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommercePriceBooks202609PriceBooks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePriceBooks202609PriceBooksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.commerce)['price-books']['2026-09']['price-books']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommercePriceBooks202609PriceBooksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksMutationKey() {
  return ['commerce', '/commerce/price-books/2026-09/price-books', 'POST'] as const
}

export function getPostCommercePriceBooks202609PriceBooksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>[0]
      options?: Parameters<
        (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']['price-books'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
          >[0]
          options?: Parameters<
            (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommercePriceBooks202609PriceBooksMutationOptions<
    TError,
    TOnMutateResult
  >()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}',
    params,
    keyArgs,
  ] as const
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey>
  >({
    queryKey: getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommercePriceBooks202609PriceBooksPriceBookId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommercePriceBooks202609PriceBooksPriceBookIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommercePriceBooks202609PriceBooksPriceBookId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommercePriceBooks202609PriceBooksPriceBookIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCommercePriceBooks202609PriceBooksPriceBookIdMutationKey() {
  return ['commerce', '/commerce/price-books/2026-09/price-books/{priceBookId}', 'DELETE'] as const
}

export function getDeleteCommercePriceBooks202609PriceBooksPriceBookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommercePriceBooks202609PriceBooksPriceBookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommercePriceBooks202609PriceBooksPriceBookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getDeleteCommercePriceBooks202609PriceBooksPriceBookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCommercePriceBooks202609PriceBooksPriceBookIdMutationKey() {
  return ['commerce', '/commerce/price-books/2026-09/price-books/{priceBookId}', 'PATCH'] as const
}

export function getPatchCommercePriceBooks202609PriceBooksPriceBookIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCommercePriceBooks202609PriceBooksPriceBookIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCommercePriceBooks202609PriceBooksPriceBookId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPatchCommercePriceBooks202609PriceBooksPriceBookIdMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdActivateMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/activate',
    'POST',
  ] as const
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdActivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['activate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['activate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['activate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksPriceBookIdActivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .activate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooksPriceBookIdActivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['activate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['activate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['activate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['activate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCommercePriceBooks202609PriceBooksPriceBookIdActivateMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdDeactivateMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/deactivate',
    'POST',
  ] as const
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdDeactivateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['deactivate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['deactivate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['deactivate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksPriceBookIdDeactivateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .deactivate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooksPriceBookIdDeactivate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['deactivate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['deactivate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['deactivate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['deactivate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCommercePriceBooks202609PriceBooksPriceBookIdDeactivateMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items',
    params,
    keyArgs,
  ] as const
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['items']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey>
  >({
    queryKey: getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommercePriceBooks202609PriceBooksPriceBookIdItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommercePriceBooks202609PriceBooksPriceBookIdItems<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['items']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items',
    'POST',
  ] as const
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['items']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooksPriceBookIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['items']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/archive',
    'POST',
  ] as const
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['archive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['items']['batch']['archive']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['archive']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['archive']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items.batch.archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchive<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['archive']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['items']['batch']['archive']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['batch']['archive']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['batch']['archive']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/create',
    'POST',
  ] as const
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['items']['batch']['create']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['create']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['create']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items.batch.create.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['create']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['items']['batch']['create']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['batch']['create']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['batch']['create']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/update',
    'POST',
  ] as const
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['items']['batch']['update']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['update']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['update']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items.batch.update.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['items']['batch']['update']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['items']['batch']['update']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['batch']['update']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['items']['batch']['update']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
          >['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey>
  >({
    queryKey: getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey(
      params,
      params2,
      options,
    ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items(params2)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
      >['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryOptions<
        TData,
        TError
      >(params, params2, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    'DELETE',
  ] as const
}

export function getDeleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
          >['delete']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['delete']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getDeleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items(params2)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['delete']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
            >['delete']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
            >['delete']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getDeleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPatchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    'PATCH',
  ] as const
}

export function getPatchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
          >['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['patch']
      >[0]
      options?: Parameters<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPatchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .items(params2)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
        >['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['patch']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            ReturnType<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
            >['patch']
          >[0]
          options?: Parameters<
            ReturnType<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
            >['patch']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPatchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdMutationOptions<
      TError,
      TOnMutateResult
    >(params, params2)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdValidateMutationKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/validate',
    'POST',
  ] as const
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdValidateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.commerce)['price-books']['2026-09']['price-books']
          >['validate']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['validate']['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['validate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePriceBooks202609PriceBooksPriceBookIdValidateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](params)
        .validate.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePriceBooks202609PriceBooksPriceBookIdValidate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.commerce)['price-books']['2026-09']['price-books']
        >['validate']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['validate']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['validate']['post']
          >[0]
          options?: Parameters<
            ReturnType<
              (typeof client.commerce)['price-books']['2026-09']['price-books']
            >['validate']['post']
          >[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults =
    getPostCommercePriceBooks202609PriceBooksPriceBookIdValidateMutationOptions<
      TError,
      TOnMutateResult
    >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
