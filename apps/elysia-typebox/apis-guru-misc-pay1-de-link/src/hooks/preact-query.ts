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

export function useV1PaymentLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['payment-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    { ...getV1PaymentLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
}

export function useSuspenseV1PaymentLinks<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>['error'], null>,
>(
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<(typeof client.v1)['payment-links']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentLinksQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.v1)['payment-links']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    { ...getV1PaymentLinksQueryOptions<TData, TError>(clientOptions), ...queryOptions },
    queryClient,
  )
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

export function usePostV1PaymentLinks<
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['payment-links']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PaymentLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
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

export function useV1PaymentLinksLinkId<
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
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentLinksLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PaymentLinksLinkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentLinksLinkId<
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
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentLinksLinkIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['payment-links']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PaymentLinksLinkIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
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

export function usePutV1PaymentLinksLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['payment-links']>['put']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1)['payment-links']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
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
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPutV1PaymentLinksLinkIdMutationOptions<TError, TOnMutateResult>(
    params,
  )
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
