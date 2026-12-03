import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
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

export function createCommercePaymentLinks202609PaymentLinks<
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
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
          ReturnType<typeof getCommercePaymentLinks202609PaymentLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      (typeof client.commerce)['payment-links']['2026-09']['payment-links']['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommercePaymentLinks202609PaymentLinksQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostCommercePaymentLinks202609PaymentLinks<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCommercePaymentLinks202609PaymentLinksMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createCommercePaymentLinks202609PaymentLinksPaymentLinkId<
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
  params: () => Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']
  >[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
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
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<
      ReturnType<(typeof client.commerce)['payment-links']['2026-09']['payment-links']>['get']
    >[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCommercePaymentLinks202609PaymentLinksPaymentLinkIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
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

export function createDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkId<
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
  params: () => Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getDeleteCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createPatchCommercePaymentLinks202609PaymentLinksPaymentLinkId<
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
  params: () => Parameters<
    (typeof client.commerce)['payment-links']['2026-09']['payment-links']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPatchCommercePaymentLinks202609PaymentLinksPaymentLinkIdMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
