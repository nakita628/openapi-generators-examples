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

export function getV1EstimateQueryKey(options?: Parameters<typeof client.v1.estimate.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/estimate', keyArgs] as const
}

export function getV1EstimateQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.estimate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.estimate.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.estimate.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.estimate.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1EstimateQueryKey>
  >({
    queryKey: getV1EstimateQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.estimate.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Estimate<
  TData = Extract<Awaited<ReturnType<typeof client.v1.estimate.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.estimate.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.estimate.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1EstimateQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.estimate.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1EstimateQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1MinAmountQueryKey(
  options?: Parameters<(typeof client.v1)['min-amount']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/min-amount', keyArgs] as const
}

export function getV1MinAmountQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['min-amount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['min-amount']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['min-amount']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['min-amount']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1MinAmountQueryKey>
  >({
    queryKey: getV1MinAmountQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['min-amount'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1MinAmount<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['min-amount']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['min-amount']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['min-amount']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1MinAmountQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['min-amount']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1MinAmountQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1PaymentIndexQueryKey(options?: Parameters<typeof client.v1.payment.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/payment/', keyArgs] as const
}

export function getV1PaymentIndexQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payment.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.payment.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.payment.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentIndexQueryKey>
  >({
    queryKey: getV1PaymentIndexQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.payment.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1PaymentIndex<
  TData = Extract<Awaited<ReturnType<typeof client.v1.payment.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.payment.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.payment.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentIndexQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.payment.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1PaymentIndexQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostV1PaymentIdUpdateMerchantEstimateMutationKey() {
  return ['v1', '/v1/payment/{id}/update-merchant-estimate', 'POST'] as const
}

export function getPostV1PaymentIdUpdateMerchantEstimateMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payment>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']>[0]
      options?: Parameters<
        ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PaymentIdUpdateMerchantEstimateMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1
        .payment(params)
        ['update-merchant-estimate'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PaymentIdUpdateMerchantEstimate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payment>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.payment>['update-merchant-estimate']['post']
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
    const mutationDefaults = getPostV1PaymentIdUpdateMerchantEstimateMutationOptions<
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

export function getV1PaymentPaymentIdQueryKey(params: Parameters<typeof client.v1.payment>[0]) {
  return ['v1', '/v1/payment/{payment_id}', params] as const
}

export function getV1PaymentPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payment>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.payment>[0],
  options?: Parameters<ReturnType<typeof client.v1.payment>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payment>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1PaymentPaymentIdQueryKey>
  >({
    queryKey: getV1PaymentPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .payment(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1PaymentPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.payment>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.payment>['get']>>['error'], null>,
>(
  params: () => Parameters<typeof client.v1.payment>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payment>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1PaymentPaymentIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.payment>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1PaymentPaymentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostV1PayoutWithdrawalsIdVerifyMutationKey() {
  return ['v1', '/v1/payout/{withdrawals-id}/verify', 'POST'] as const
}

export function getPostV1PayoutWithdrawalsIdVerifyMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payout>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.payout>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.payout>['verify']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.payout>['verify']['post']>[0]
      options?: Parameters<ReturnType<typeof client.v1.payout>['verify']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostV1PayoutWithdrawalsIdVerifyMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.payout(params).verify.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostV1PayoutWithdrawalsIdVerify<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.payout>['verify']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.payout>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.payout>['verify']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.payout>['verify']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.payout>['verify']['post']>[1]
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
    const mutationDefaults = getPostV1PayoutWithdrawalsIdVerifyMutationOptions<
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

export function getV1SubPartnerQueryKey(
  options?: Parameters<(typeof client.v1)['sub-partner']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sub-partner', keyArgs] as const
}

export function getV1SubPartnerQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sub-partner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sub-partner']['get']>>['error'], null>,
>(options?: Parameters<(typeof client.v1)['sub-partner']['get']>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<(typeof client.v1)['sub-partner']['get']>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubPartnerQueryKey>
  >({
    queryKey: getV1SubPartnerQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['sub-partner'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubPartner<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sub-partner']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<(typeof client.v1)['sub-partner']['get']>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sub-partner']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubPartnerQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['sub-partner']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SubPartnerQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1SubPartnerBalanceIdQueryKey(
  params: Parameters<(typeof client.v1)['sub-partner']['balance']>[0],
) {
  return ['v1', '/v1/sub-partner/balance/{id}', params] as const
}

export function getV1SubPartnerBalanceIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['sub-partner']['balance']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubPartnerBalanceIdQueryKey>
  >({
    queryKey: getV1SubPartnerBalanceIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['sub-partner']
        .balance(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubPartnerBalanceId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['sub-partner']['balance']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubPartnerBalanceIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['sub-partner']['balance']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubPartnerBalanceIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1SubPartnerTransferIdQueryKey(
  params: Parameters<(typeof client.v1)['sub-partner']['transfer']>[0],
) {
  return ['v1', '/v1/sub-partner/transfer/{id}', params] as const
}

export function getV1SubPartnerTransferIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v1)['sub-partner']['transfer']>[0],
  options?: Parameters<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubPartnerTransferIdQueryKey>
  >({
    queryKey: getV1SubPartnerTransferIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['sub-partner']
        .transfer(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubPartnerTransferId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client.v1)['sub-partner']['transfer']>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubPartnerTransferIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<(typeof client.v1)['sub-partner']['transfer']>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubPartnerTransferIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getV1SubPartnerTransfersQueryKey(
  options?: Parameters<(typeof client.v1)['sub-partner']['transfers']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/sub-partner/transfers', keyArgs] as const
}

export function getV1SubPartnerTransfersQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sub-partner']['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sub-partner']['transfers']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.v1)['sub-partner']['transfers']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['sub-partner']['transfers']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubPartnerTransfersQueryKey>
  >({
    queryKey: getV1SubPartnerTransfersQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1['sub-partner'].transfers.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubPartnerTransfers<
  TData = Extract<
    Awaited<ReturnType<(typeof client.v1)['sub-partner']['transfers']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['sub-partner']['transfers']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.v1)['sub-partner']['transfers']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubPartnerTransfersQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.v1)['sub-partner']['transfers']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SubPartnerTransfersQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1SubscriptionsQueryKey(
  options?: Parameters<typeof client.v1.subscriptions.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/subscriptions', keyArgs] as const
}

export function getV1SubscriptionsQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.subscriptions.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsQueryKey>
  >({
    queryKey: getV1SubscriptionsQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.subscriptions.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1Subscriptions<
  TData = Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.v1.subscriptions.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubscriptionsQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.subscriptions.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SubscriptionsQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1SubscriptionsPlansQueryKey(
  options?: Parameters<typeof client.v1.subscriptions.plans.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/subscriptions/plans', keyArgs] as const
}

export function getV1SubscriptionsPlansQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.subscriptions.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.plans.get>>['error'], null>,
>(options?: Parameters<typeof client.v1.subscriptions.plans.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.v1.subscriptions.plans.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsPlansQueryKey>
  >({
    queryKey: getV1SubscriptionsPlansQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.subscriptions.plans.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubscriptionsPlans<
  TData = Extract<
    Awaited<ReturnType<typeof client.v1.subscriptions.plans.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.v1.subscriptions.plans.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.v1.subscriptions.plans.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubscriptionsPlansQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.v1.subscriptions.plans.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getV1SubscriptionsPlansQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getV1SubscriptionsPlansPlanIdQueryKey(
  params: Parameters<typeof client.v1.subscriptions.plans>[0],
) {
  return ['v1', '/v1/subscriptions/plans/{plan-id}', params] as const
}

export function getV1SubscriptionsPlansPlanIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions.plans>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions.plans>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsPlansPlanIdQueryKey>
  >({
    queryKey: getV1SubscriptionsPlansPlanIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1.subscriptions
        .plans(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubscriptionsPlansPlanId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions.plans>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubscriptionsPlansPlanIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.subscriptions.plans>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsPlansPlanIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPatchV1SubscriptionsPlansPlanIdMutationKey() {
  return ['v1', '/v1/subscriptions/plans/{plan-id}', 'PATCH'] as const
}

export function getPatchV1SubscriptionsPlansPlanIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions.plans>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions.plans>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions.plans>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchV1SubscriptionsPlansPlanIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions.plans(params).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPatchV1SubscriptionsPlansPlanId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions.plans>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions.plans>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.subscriptions.plans>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.v1.subscriptions.plans>['patch']>[1]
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
    const mutationDefaults = getPatchV1SubscriptionsPlansPlanIdMutationOptions<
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

export function getV1SubscriptionsSubIdQueryKey(
  params: Parameters<typeof client.v1.subscriptions>[0],
) {
  return ['v1', '/v1/subscriptions/{sub_id}', params] as const
}

export function getV1SubscriptionsSubIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.subscriptions>[0],
  options?: Parameters<ReturnType<typeof client.v1.subscriptions>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getV1SubscriptionsSubIdQueryKey>
  >({
    queryKey: getV1SubscriptionsSubIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.v1
        .subscriptions(params)
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function createV1SubscriptionsSubId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getV1SubscriptionsSubIdQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.v1.subscriptions>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getV1SubscriptionsSubIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getDeleteV1SubscriptionsSubIdMutationKey() {
  return ['v1', '/v1/subscriptions/{sub_id}', 'DELETE'] as const
}

export function getDeleteV1SubscriptionsSubIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.v1.subscriptions>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[0]
      options?: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteV1SubscriptionsSubIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.v1.subscriptions(params).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeleteV1SubscriptionsSubId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.v1.subscriptions>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.v1.subscriptions>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.subscriptions>['delete']>[1]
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
    const mutationDefaults = getDeleteV1SubscriptionsSubIdMutationOptions<TError, TOnMutateResult>(
      params(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
