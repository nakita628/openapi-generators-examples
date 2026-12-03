import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV1PaymentLinksQueryKey(
  options: Parameters<(typeof client.v1)['payment-links']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payment-links', keyArgs] as const
}

export function getV1PaymentLinksQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>['error'], null>,
>(options: Parameters<(typeof client.v1)['payment-links']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentLinksQueryKey>
  >({
    queryKey: getV1PaymentLinksQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-links'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1PaymentLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>['error'], null>,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentLinksQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['payment-links']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getV1PaymentLinksQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1PaymentLinksMutationKey() {
  return ['v1', '/v1/payment-links', 'POST'] as const
}

export function getPostV1PaymentLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['payment-links']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.v1)['payment-links']['post']>[0]
      options?: Parameters<(typeof client.v1)['payment-links']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-links'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PaymentLinks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['payment-links']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.v1)['payment-links']['post']>[0]
            options?: Parameters<(typeof client.v1)['payment-links']['post']>[1]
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
    const mutationDefaults = getPostV1PaymentLinksMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getV1PaymentLinksLinkIdQueryKey(
  params: Parameters<(typeof client.v1)['payment-links']>[0],
) {
  return ['v1', '/v1/payment-links/{linkId}', params] as const
}

export function getV1PaymentLinksLinkIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['payment-links']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['payment-links']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentLinksLinkIdQueryKey>
  >({
    queryKey: getV1PaymentLinksLinkIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['payment-links'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1PaymentLinksLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['payment-links']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentLinksLinkIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-links']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentLinksLinkIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPutV1PaymentLinksLinkIdMutationKey() {
  return ['v1', '/v1/payment-links/{linkId}', 'PUT'] as const
}

export function getPutV1PaymentLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1)['payment-links']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['put']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.v1)['payment-links']>['put']>[0]
      options?: Parameters<ReturnType<(typeof client.v1)['payment-links']>['put']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPutV1PaymentLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1['payment-links'](params).put(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPutV1PaymentLinksLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1)['payment-links']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['put']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.v1)['payment-links']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v1)['payment-links']>['put']>[1]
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
    const mutationDefaults = getPutV1PaymentLinksLinkIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
