import { useQuery, useMutation, mutationOptions } from '@tanstack/vue-query'
import type {
  UseQueryOptions,
  QueryFunctionContext,
  UseMutationOptions,
  QueryClient,
} from '@tanstack/vue-query'
import { computed, toValue } from 'vue'
import type { MaybeRefOrGetter } from 'vue'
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

export function getCommercePriceBooks202609PriceBooksQueryOptions(
  options?: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>[0],
) {
  return {
    queryKey: getCommercePriceBooks202609PriceBooksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commerce['price-books']['2026-09']['price-books'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommercePriceBooks202609PriceBooksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCommercePriceBooks202609PriceBooksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commerce['price-books']['2026-09']['price-books'].get({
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommercePriceBooks202609PriceBooksPriceBookIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.commerce)['price-books']['2026-09']['price-books']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['patch']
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](toValue(params))
        .items.get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommercePriceBooks202609PriceBooksPriceBookIdItemsQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](toValue(params))
          .items.get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >[0]
  >,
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
    toValue(params),
    toValue(params2),
    keyArgs,
  ] as const
}

export function getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >[0]
  >,
  options?: Parameters<
    ReturnType<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey(
        params,
        params2,
        options,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commerce['price-books']['2026-09']
        ['price-books'](toValue(params))
        .items(toValue(params2))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdQueryKey(
          params,
          params2,
          clientOptions,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](toValue(params))
          .items(toValue(params2))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >[0]
  >,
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
        ['price-books'](toValue(params))
        .items(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['delete']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >[0]
  >,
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
        ['price-books'](toValue(params))
        .items(toValue(params2))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  params2: MaybeRefOrGetter<
    Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
    >[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<
                  (typeof client.commerce)['price-books']['2026-09']['price-books']
                >['items']
              >['patch']
            >[1]
          },
          TOnMutateResult
        >,
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
) {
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
        ['price-books'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
