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

export function getCommercePaymentLinks202609PaymentLinksQueryKey(
  options?: Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/payment-links/2026-09/payment-links', keyArgs] as const
}

export function getCommercePaymentLinks202609PaymentLinksQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePaymentLinks202609PaymentLinksQueryKey>
  >({
    queryKey: getCommercePaymentLinks202609PaymentLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce['payment-links']['2026-09'][
        'payment-links'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommercePaymentLinks202609PaymentLinks<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePaymentLinks202609PaymentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommercePaymentLinks202609PaymentLinksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommercePaymentLinks202609PaymentLinks<
  TData = Extract<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
    >['error'],
    null
  >,
>(
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePaymentLinks202609PaymentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommercePaymentLinks202609PaymentLinksQueryOptions<TData, TError>(clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostCommercePaymentLinks202609PaymentLinksMutationKey() {
  return ['commerce', '/commerce/payment-links/2026-09/payment-links', 'POST'] as const
}

export function getPostCommercePaymentLinks202609PaymentLinksMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
      >[0]
      options?: Parameters<
        (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCommercePaymentLinks202609PaymentLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['payment-links']['2026-09'][
        'payment-links'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCommercePaymentLinks202609PaymentLinks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']>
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
            ReturnType<
              (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
            >
          >,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<
            (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
          >[0]
          options?: Parameters<
            (typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']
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
  const mutationDefaults = getPostCommercePaymentLinks202609PaymentLinksMutationOptions<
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

export function getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey(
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

export function getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
      >
    >,
    { error: null }
  >['data'],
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
  options?: Parameters<
    ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey>
  >({
    queryKey: getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.commerce['payment-links']['2026-09']
        ['payment-links'](params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useCommercePaymentLinks202609PaymentLinksPaymentLinkId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseCommercePaymentLinks202609PaymentLinksPaymentLinkId<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
      >
    >,
    { error: null }
  >['data'],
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
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']
              >['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationKey() {
  return [
    'commerce',
    '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
    'DELETE',
  ] as const
}

export function getDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['delete']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]) {
  return mutationOptions<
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
    {
      body?: Parameters<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['delete']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['delete']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['payment-links']['2026-09']
        ['payment-links'](params)
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
    getDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationOptions<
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

export function getPatchCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationKey() {
  return [
    'commerce',
    '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
    'PATCH',
  ] as const
}

export function getPatchCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['patch']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.commerce['payment-links']['2026-09']
        ['payment-links'](params)
        .patch(body, options)
      if (error) throw error
      return data
    },
  })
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
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
        {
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
    getPatchCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationOptions<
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
