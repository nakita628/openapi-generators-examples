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

export function createPostV1PaymentsPayouts<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payments.payouts.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentsPayoutsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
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

export function createV1PaymentsPayoutsId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.payments.payouts>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payments.payouts>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentsPayoutsIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payments.payouts>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentsPayoutsIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createV1PaymentsPayoutsItemPayoutItemId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentsPayoutsItemPayoutItemIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1.payments)['payouts-item']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentsPayoutsItemPayoutItemIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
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

export function createPostV1PaymentsPayoutsItemPayoutItemIdCancel<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v1.payments)['payouts-item']>['cancel']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.v1.payments)['payouts-item']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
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
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostV1PaymentsPayoutsItemPayoutItemIdCancelMutationOptions<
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
