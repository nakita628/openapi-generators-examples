import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getCommerceKey() {
  return ['commerce'] as const
}

export function getGetCommercePaymentLinks202609PaymentLinksKey(
  options?: Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/payment-links/2026-09/payment-links', keyArgs] as const
}

export function useGetCommercePaymentLinks202609PaymentLinks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePaymentLinks202609PaymentLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.commerce['payment-links']['2026-09']['payment-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommercePaymentLinks202609PaymentLinks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePaymentLinks202609PaymentLinksKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.commerce['payment-links']['2026-09']['payment-links'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCommercePaymentLinks202609PaymentLinksKey() {
  return ['commerce', '/commerce/payment-links/2026-09/payment-links', 'POST'] as const
}

export function usePostCommercePaymentLinks202609PaymentLinks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
      >[0]
      options?: Parameters<
        (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCommercePaymentLinks202609PaymentLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
        >[0]
        options?: Parameters<
          (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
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
              (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
            >[0]
            options?: Parameters<
              (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.commerce['payment-links']['2026-09'][
          'payment-links'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCommercePaymentLinks202609PaymentLinksPaymentLinkIdKey(
  params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0],
  options?: Parameters<
    ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'commerce',
    '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
    params,
    keyArgs,
  ] as const
}

export function useGetCommercePaymentLinks202609PaymentLinksPaymentLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePaymentLinks202609PaymentLinksPaymentLinkIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['payment-links']['2026-09']
          ['payment-links'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCommercePaymentLinks202609PaymentLinksPaymentLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCommercePaymentLinks202609PaymentLinksPaymentLinkIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.commerce['payment-links']['2026-09']
          ['payment-links'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdKey() {
  return [
    'commerce',
    '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
    'DELETE',
  ] as const
}

export function useDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.commerce)['payment-links']['2026-09']['payment-links']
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
            (typeof client.commerce)['payment-links']['2026-09']['payment-links']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.commerce)['payment-links']['2026-09']['payment-links']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.commerce)['payment-links']['2026-09']['payment-links']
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
            (typeof client.commerce)['payment-links']['2026-09']['payment-links']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            (typeof client.commerce)['payment-links']['2026-09']['payment-links']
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
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.commerce['payment-links']['2026-09']
          ['payment-links'](params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchCommercePaymentLinks202609PaymentLinksPaymentLinkIdKey() {
  return [
    'commerce',
    '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
    'PATCH',
  ] as const
}

export function usePatchCommercePaymentLinks202609PaymentLinksPaymentLinkId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.commerce)['payment-links']['2026-09']['payment-links']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchCommercePaymentLinks202609PaymentLinksPaymentLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.commerce)['payment-links']['2026-09']['payment-links']
            >['patch']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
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
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']
              >['patch']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']
              >['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.commerce['payment-links']['2026-09']
          ['payment-links'](params)
          .patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
