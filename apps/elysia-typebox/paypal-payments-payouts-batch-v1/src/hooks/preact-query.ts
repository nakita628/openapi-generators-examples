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

export function getPostV1PaymentsPayoutsMutationKey() {
  return ['v1', '/v1/payments/payouts', 'POST'] as const
}

export function getPostV1PaymentsPayoutsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payments.payouts.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.v1.payments.payouts.post>[0]
      options?: Parameters<typeof client.v1.payments.payouts.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsPayoutsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments.payouts.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentsPayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<typeof client.v1.payments.payouts.post>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<typeof client.v1.payments.payouts.post>[0]
          options?: Parameters<typeof client.v1.payments.payouts.post>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostV1PaymentsPayoutsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getV1PaymentsPayoutsIdQueryKey(
  params: Parameters<typeof client.v1.payments.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payments/payouts/{id}', params, keyArgs] as const
}

export function getV1PaymentsPayoutsIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments.payouts>[0],
  options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPayoutsIdQueryKey>
  >({
    queryKey: getV1PaymentsPayoutsIdQueryKey(params, options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payments
        .payouts(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentsPayoutsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments.payouts>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPayoutsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PaymentsPayoutsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentsPayoutsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.payments.payouts>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPayoutsIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PaymentsPayoutsIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getV1PaymentsPayoutsItemPayoutItemIdQueryKey(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
) {
  return ['v1', '/v1/payments/payouts-item/{payout_item_id}', params] as const
}

export function getV1PaymentsPayoutsItemPayoutItemIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: Parameters<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentsPayoutsItemPayoutItemIdQueryKey>
  >({
    queryKey: getV1PaymentsPayoutsItemPayoutItemIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payments['payouts-item'](params).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useV1PaymentsPayoutsItemPayoutItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPayoutsItemPayoutItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...getV1PaymentsPayoutsItemPayoutItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseV1PaymentsPayoutsItemPayoutItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getV1PaymentsPayoutsItemPayoutItemIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useSuspenseQuery(
    {
      ...getV1PaymentsPayoutsItemPayoutItemIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostV1PaymentsPayoutsItemPayoutItemIdCancelMutationKey() {
  return ['v1', '/v1/payments/payouts-item/{payout_item_id}/cancel', 'POST'] as const
}

export function getPostV1PaymentsPayoutsItemPayoutItemIdCancelMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.v1.payments)['payouts-item']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
      >[0]
      options?: Parameters<
        ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentsPayoutsItemPayoutItemIdCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payments['payouts-item'](params).cancel.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostV1PaymentsPayoutsItemPayoutItemIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
          >,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<
            ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
          >[0]
          options?: Parameters<
            ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']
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
  const mutationDefaults = getPostV1PaymentsPayoutsItemPayoutItemIdCancelMutationOptions<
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
