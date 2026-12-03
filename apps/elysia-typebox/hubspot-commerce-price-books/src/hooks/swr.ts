import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCommerceKey() {
  return ['commerce'] as const
}

export function getGetCommercePriceBooks202609PriceBooksKey(
  options?: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/price-books/2026-09/price-books', keyArgs] as const
}

export function useGetCommercePriceBooks202609PriceBooks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.commerce['price-books']['2026-09']['price-books'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommercePriceBooks202609PriceBooks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.commerce['price-books']['2026-09']['price-books'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksKey() {
  return ['commerce', '/commerce/price-books/2026-09/price-books', 'POST'] as const
}

export function usePostCommercePriceBooks202609PriceBooks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>[0]
      options?: Parameters<
        (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommercePriceBooks202609PriceBooksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
        >[0]
        options?: Parameters<
          (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
            >[0]
            options?: Parameters<
              (typeof client.commerce)['price-books']['2026-09']['price-books']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']['price-books'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommercePriceBooks202609PriceBooksPriceBookIdKey(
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

export function useGetCommercePriceBooks202609PriceBooksPriceBookId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksPriceBookIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommercePriceBooks202609PriceBooksPriceBookId<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksPriceBookIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCommercePriceBooks202609PriceBooksPriceBookIdKey() {
  return ['commerce', '/commerce/price-books/2026-09/price-books/{priceBookId}', 'DELETE'] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommercePriceBooks202609PriceBooksPriceBookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCommercePriceBooks202609PriceBooksPriceBookIdKey() {
  return ['commerce', '/commerce/price-books/2026-09/price-books/{priceBookId}', 'PATCH'] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCommercePriceBooks202609PriceBooksPriceBookIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdActivateKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/activate',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommercePriceBooks202609PriceBooksPriceBookIdActivateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .activate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdDeactivateKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/deactivate',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommercePriceBooks202609PriceBooksPriceBookIdDeactivateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .deactivate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommercePriceBooks202609PriceBooksPriceBookIdItemsKey(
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

export function useGetCommercePriceBooks202609PriceBooksPriceBookIdItems<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksPriceBookIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommercePriceBooks202609PriceBooksPriceBookIdItems<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksPriceBookIdItemsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/archive',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchArchiveKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items.batch.archive.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/create',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchCreateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items.batch.create.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/batch/update',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostCommercePriceBooks202609PriceBooksPriceBookIdItemsBatchUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items.batch.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdKey(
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

export function useGetCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemId<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    'DELETE',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/items/{priceBookItemId}',
    'PATCH',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  params2: Parameters<
    ReturnType<(typeof client.commerce)['price-books']['2026-09']['price-books']>['items']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPatchCommercePriceBooks202609PriceBooksPriceBookIdItemsPriceBookItemIdKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .items(params2)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCommercePriceBooks202609PriceBooksPriceBookIdValidateKey() {
  return [
    'commerce',
    '/commerce/price-books/2026-09/price-books/{priceBookId}/validate',
    'POST',
  ] as const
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
>(
  params: Parameters<(typeof client.commerce)['price-books']['2026-09']['price-books']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommercePriceBooks202609PriceBooksPriceBookIdValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.commerce['price-books']['2026-09']
          ['price-books'](params)
          .validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
