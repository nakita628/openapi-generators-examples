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

export function getCommercePaymentLinks202609PaymentLinksQueryKey(
  options?: Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['commerce', '/commerce/payment-links/2026-09/payment-links', keyArgs] as const
}

export function getCommercePaymentLinks202609PaymentLinksQueryOptions(
  options?: Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
  >[0],
) {
  return {
    queryKey: getCommercePaymentLinks202609PaymentLinksQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commerce['payment-links']['2026-09'][
        'payment-links'
      ].get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getCommercePaymentLinks202609PaymentLinksQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: getCommercePaymentLinks202609PaymentLinksQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commerce['payment-links']['2026-09'][
          'payment-links'
        ].get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'commerce',
    '/commerce/payment-links/2026-09/payment-links/{paymentLinkId}',
    toValue(params),
    keyArgs,
  ] as const
}

export function getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]
  >,
  options?: Parameters<
    ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey(params, options),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.commerce['payment-links']['2026-09']
        ['payment-links'](toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]
  >,
  options?: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryKey(params, clientOptions),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.commerce['payment-links']['2026-09']
          ['payment-links'](toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]
  >,
) {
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
        ['payment-links'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
>(
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]
  >,
) {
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
        ['payment-links'](toValue(params))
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>[0]
  >,
  options?: {
    mutation?: Omit<
      Extract<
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
        { mutationFn?: unknown }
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
