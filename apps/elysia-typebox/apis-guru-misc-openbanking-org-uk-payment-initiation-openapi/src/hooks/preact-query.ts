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

export function getDomesticPaymentConsentsKey() {
  return ['domestic-payment-consents'] as const
}

export function getDomesticPaymentsKey() {
  return ['domestic-payments'] as const
}

export function getDomesticScheduledPaymentConsentsKey() {
  return ['domestic-scheduled-payment-consents'] as const
}

export function getDomesticScheduledPaymentsKey() {
  return ['domestic-scheduled-payments'] as const
}

export function getDomesticStandingOrderConsentsKey() {
  return ['domestic-standing-order-consents'] as const
}

export function getDomesticStandingOrdersKey() {
  return ['domestic-standing-orders'] as const
}

export function getFilePaymentConsentsKey() {
  return ['file-payment-consents'] as const
}

export function getFilePaymentsKey() {
  return ['file-payments'] as const
}

export function getInternationalPaymentConsentsKey() {
  return ['international-payment-consents'] as const
}

export function getInternationalPaymentsKey() {
  return ['international-payments'] as const
}

export function getInternationalScheduledPaymentConsentsKey() {
  return ['international-scheduled-payment-consents'] as const
}

export function getInternationalScheduledPaymentsKey() {
  return ['international-scheduled-payments'] as const
}

export function getInternationalStandingOrderConsentsKey() {
  return ['international-standing-order-consents'] as const
}

export function getInternationalStandingOrdersKey() {
  return ['international-standing-orders'] as const
}

export function getPostDomesticPaymentConsentsMutationKey() {
  return ['domestic-payment-consents', '/domestic-payment-consents', 'POST'] as const
}

export function getPostDomesticPaymentConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-payment-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticPaymentConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-payment-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-payment-consents']['post']>[0]
          options: Parameters<(typeof client)['domestic-payment-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticPaymentConsentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomesticPaymentConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
) {
  return ['domestic-payment-consents', '/domestic-payment-consents/{ConsentId}', params] as const
}

export function getDomesticPaymentConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-payment-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticPaymentConsentsConsentIdQueryKey>
  >({
    queryKey: getDomesticPaymentConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-payment-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticPaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-payment-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticPaymentConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticPaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-payment-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticPaymentConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
) {
  return [
    'domestic-payment-consents',
    '/domestic-payment-consents/{ConsentId}/funds-confirmation',
    params,
  ] as const
}

export function getDomesticPaymentConsentsConsentIdFundsConfirmationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: Parameters<
    ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey>
  >({
    queryKey: getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-payment-consents'](params)[
        'funds-confirmation'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticPaymentConsentsConsentIdFundsConfirmation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticPaymentConsentsConsentIdFundsConfirmationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticPaymentConsentsConsentIdFundsConfirmation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticPaymentConsentsConsentIdFundsConfirmationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDomesticPaymentsMutationKey() {
  return ['domestic-payments', '/domestic-payments', 'POST'] as const
}

export function getPostDomesticPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-payments']['post']>[0]
      options: Parameters<(typeof client)['domestic-payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-payments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-payments']['post']>[0]
          options: Parameters<(typeof client)['domestic-payments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomesticPaymentsDomesticPaymentIdQueryKey(
  params: Parameters<(typeof client)['domestic-payments']>[0],
) {
  return ['domestic-payments', '/domestic-payments/{DomesticPaymentId}', params] as const
}

export function getDomesticPaymentsDomesticPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-payments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticPaymentsDomesticPaymentIdQueryKey>
  >({
    queryKey: getDomesticPaymentsDomesticPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-payments'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticPaymentsDomesticPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentsDomesticPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticPaymentsDomesticPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticPaymentsDomesticPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentsDomesticPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticPaymentsDomesticPaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['domestic-payments']>[0],
) {
  return [
    'domestic-payments',
    '/domestic-payments/{DomesticPaymentId}/payment-details',
    params,
  ] as const
}

export function getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: Parameters<
    ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey>
  >({
    queryKey: getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-payments'](params)['payment-details'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticPaymentsDomesticPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticPaymentsDomesticPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDomesticScheduledPaymentConsentsMutationKey() {
  return [
    'domestic-scheduled-payment-consents',
    '/domestic-scheduled-payment-consents',
    'POST',
  ] as const
}

export function getPostDomesticScheduledPaymentConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticScheduledPaymentConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-scheduled-payment-consents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticScheduledPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[0]
          options: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticScheduledPaymentConsentsMutationOptions<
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

export function getDomesticScheduledPaymentConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
) {
  return [
    'domestic-scheduled-payment-consents',
    '/domestic-scheduled-payment-consents/{ConsentId}',
    params,
  ] as const
}

export function getDomesticScheduledPaymentConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticScheduledPaymentConsentsConsentIdQueryKey>
  >({
    queryKey: getDomesticScheduledPaymentConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-scheduled-payment-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticScheduledPaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticScheduledPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticScheduledPaymentConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticScheduledPaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticScheduledPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticScheduledPaymentConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDomesticScheduledPaymentsMutationKey() {
  return ['domestic-scheduled-payments', '/domestic-scheduled-payments', 'POST'] as const
}

export function getPostDomesticScheduledPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[0]
      options: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticScheduledPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-scheduled-payments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticScheduledPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[0]
          options: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticScheduledPaymentsMutationOptions<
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

export function getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
) {
  return [
    'domestic-scheduled-payments',
    '/domestic-scheduled-payments/{DomesticScheduledPaymentId}',
    params,
  ] as const
}

export function getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey>
  >({
    queryKey: getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-scheduled-payments'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticScheduledPaymentsDomesticScheduledPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticScheduledPaymentsDomesticScheduledPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
) {
  return [
    'domestic-scheduled-payments',
    '/domestic-scheduled-payments/{DomesticScheduledPaymentId}/payment-details',
    params,
  ] as const
}

export function getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: Parameters<
    ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey>
  >({
    queryKey: getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-scheduled-payments'](params)[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDomesticStandingOrderConsentsMutationKey() {
  return ['domestic-standing-order-consents', '/domestic-standing-order-consents', 'POST'] as const
}

export function getPostDomesticStandingOrderConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticStandingOrderConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-standing-order-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticStandingOrderConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[0]
          options: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticStandingOrderConsentsMutationOptions<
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

export function getDomesticStandingOrderConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['domestic-standing-order-consents']>[0],
) {
  return [
    'domestic-standing-order-consents',
    '/domestic-standing-order-consents/{ConsentId}',
    params,
  ] as const
}

export function getDomesticStandingOrderConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-order-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticStandingOrderConsentsConsentIdQueryKey>
  >({
    queryKey: getDomesticStandingOrderConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-standing-order-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticStandingOrderConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-order-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticStandingOrderConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticStandingOrderConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticStandingOrderConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-order-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticStandingOrderConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticStandingOrderConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostDomesticStandingOrdersMutationKey() {
  return ['domestic-standing-orders', '/domestic-standing-orders', 'POST'] as const
}

export function getPostDomesticStandingOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['domestic-standing-orders']['post']>[0]
      options: Parameters<(typeof client)['domestic-standing-orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDomesticStandingOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['domestic-standing-orders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDomesticStandingOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['domestic-standing-orders']['post']>[0]
          options: Parameters<(typeof client)['domestic-standing-orders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostDomesticStandingOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDomesticStandingOrdersDomesticStandingOrderIdQueryKey(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
) {
  return [
    'domestic-standing-orders',
    '/domestic-standing-orders/{DomesticStandingOrderId}',
    params,
  ] as const
}

export function getDomesticStandingOrdersDomesticStandingOrderIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: Parameters<ReturnType<(typeof client)['domestic-standing-orders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdQueryKey>
  >({
    queryKey: getDomesticStandingOrdersDomesticStandingOrderIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-standing-orders'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticStandingOrdersDomesticStandingOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-standing-orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticStandingOrdersDomesticStandingOrderIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticStandingOrdersDomesticStandingOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['domestic-standing-orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticStandingOrdersDomesticStandingOrderIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
) {
  return [
    'domestic-standing-orders',
    '/domestic-standing-orders/{DomesticStandingOrderId}/payment-details',
    params,
  ] as const
}

export function getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: Parameters<
    ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey>
  >({
    queryKey: getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['domestic-standing-orders'](params)[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilePaymentConsentsMutationKey() {
  return ['file-payment-consents', '/file-payment-consents', 'POST'] as const
}

export function getPostFilePaymentConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['file-payment-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilePaymentConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-payment-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilePaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-payment-consents']['post']>[0]
          options: Parameters<(typeof client)['file-payment-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilePaymentConsentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilePaymentConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
) {
  return ['file-payment-consents', '/file-payment-consents/{ConsentId}', params] as const
}

export function getFilePaymentConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilePaymentConsentsConsentIdQueryKey>
  >({
    queryKey: getFilePaymentConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-payment-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilePaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFilePaymentConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilePaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFilePaymentConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFilePaymentConsentsConsentIdFileQueryKey(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
) {
  return ['file-payment-consents', '/file-payment-consents/{ConsentId}/file', params] as const
}

export function getFilePaymentConsentsConsentIdFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilePaymentConsentsConsentIdFileQueryKey>
  >({
    queryKey: getFilePaymentConsentsConsentIdFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-payment-consents'](params).file.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilePaymentConsentsConsentIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentConsentsConsentIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFilePaymentConsentsConsentIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilePaymentConsentsConsentIdFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentConsentsConsentIdFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFilePaymentConsentsConsentIdFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostFilePaymentConsentsConsentIdFileMutationKey() {
  return ['file-payment-consents', '/file-payment-consents/{ConsentId}/file', 'POST'] as const
}

export function getPostFilePaymentConsentsConsentIdFileMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client)['file-payment-consents']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>[0]
      options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilePaymentConsentsConsentIdFileMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-payment-consents'](params).file.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilePaymentConsentsConsentIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>[0]
          options: Parameters<
            ReturnType<(typeof client)['file-payment-consents']>['file']['post']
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
  const mutationDefaults = getPostFilePaymentConsentsConsentIdFileMutationOptions<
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

export function getPostFilePaymentsMutationKey() {
  return ['file-payments', '/file-payments', 'POST'] as const
}

export function getPostFilePaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['file-payments']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<(typeof client)['file-payments']['post']>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<(typeof client)['file-payments']['post']>[0]
      options: Parameters<(typeof client)['file-payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostFilePaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['file-payments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostFilePayments<
  TError = Exclude<Awaited<ReturnType<(typeof client)['file-payments']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['file-payments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['file-payments']['post']>[0]
          options: Parameters<(typeof client)['file-payments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostFilePaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getFilePaymentsFilePaymentIdQueryKey(
  params: Parameters<(typeof client)['file-payments']>[0],
) {
  return ['file-payments', '/file-payments/{FilePaymentId}', params] as const
}

export function getFilePaymentsFilePaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: Parameters<ReturnType<(typeof client)['file-payments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilePaymentsFilePaymentIdQueryKey>
  >({
    queryKey: getFilePaymentsFilePaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-payments'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilePaymentsFilePaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentsFilePaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFilePaymentsFilePaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilePaymentsFilePaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentsFilePaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFilePaymentsFilePaymentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFilePaymentsFilePaymentIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['file-payments']>[0],
) {
  return ['file-payments', '/file-payments/{FilePaymentId}/payment-details', params] as const
}

export function getFilePaymentsFilePaymentIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: Parameters<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilePaymentsFilePaymentIdPaymentDetailsQueryKey>
  >({
    queryKey: getFilePaymentsFilePaymentIdPaymentDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-payments'](params)['payment-details'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilePaymentsFilePaymentIdPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentsFilePaymentIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFilePaymentsFilePaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilePaymentsFilePaymentIdPaymentDetails<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentsFilePaymentIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFilePaymentsFilePaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getFilePaymentsFilePaymentIdReportFileQueryKey(
  params: Parameters<(typeof client)['file-payments']>[0],
) {
  return ['file-payments', '/file-payments/{FilePaymentId}/report-file', params] as const
}

export function getFilePaymentsFilePaymentIdReportFileQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: Parameters<ReturnType<(typeof client)['file-payments']>['report-file']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getFilePaymentsFilePaymentIdReportFileQueryKey>
  >({
    queryKey: getFilePaymentsFilePaymentIdReportFileQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['file-payments'](params)['report-file'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useFilePaymentsFilePaymentIdReportFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentsFilePaymentIdReportFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payments']>['report-file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getFilePaymentsFilePaymentIdReportFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseFilePaymentsFilePaymentIdReportFile<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getFilePaymentsFilePaymentIdReportFileQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['file-payments']>['report-file']['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getFilePaymentsFilePaymentIdReportFileQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInternationalPaymentConsentsMutationKey() {
  return ['international-payment-consents', '/international-payment-consents', 'POST'] as const
}

export function getPostInternationalPaymentConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['international-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['international-payment-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternationalPaymentConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['international-payment-consents'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInternationalPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['international-payment-consents']['post']>[0]
          options: Parameters<(typeof client)['international-payment-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInternationalPaymentConsentsMutationOptions<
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

export function getInternationalPaymentConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
) {
  return [
    'international-payment-consents',
    '/international-payment-consents/{ConsentId}',
    params,
  ] as const
}

export function getInternationalPaymentConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: Parameters<ReturnType<(typeof client)['international-payment-consents']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalPaymentConsentsConsentIdQueryKey>
  >({
    queryKey: getInternationalPaymentConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-payment-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalPaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-payment-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalPaymentConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalPaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-payment-consents']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalPaymentConsentsConsentIdQueryOptions<TData, TError>(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
) {
  return [
    'international-payment-consents',
    '/international-payment-consents/{ConsentId}/funds-confirmation',
    params,
  ] as const
}

export function getInternationalPaymentConsentsConsentIdFundsConfirmationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: Parameters<
    ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey>
  >({
    queryKey: getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-payment-consents'](params)[
        'funds-confirmation'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalPaymentConsentsConsentIdFundsConfirmation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['international-payment-consents']
              >['funds-confirmation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalPaymentConsentsConsentIdFundsConfirmationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalPaymentConsentsConsentIdFundsConfirmation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['international-payment-consents']
              >['funds-confirmation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalPaymentConsentsConsentIdFundsConfirmationQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInternationalPaymentsMutationKey() {
  return ['international-payments', '/international-payments', 'POST'] as const
}

export function getPostInternationalPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['international-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['international-payments']['post']>[0]
      options: Parameters<(typeof client)['international-payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternationalPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['international-payments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInternationalPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['international-payments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['international-payments']['post']>[0]
          options: Parameters<(typeof client)['international-payments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInternationalPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getInternationalPaymentsInternationalPaymentIdQueryKey(
  params: Parameters<(typeof client)['international-payments']>[0],
) {
  return [
    'international-payments',
    '/international-payments/{InternationalPaymentId}',
    params,
  ] as const
}

export function getInternationalPaymentsInternationalPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: Parameters<ReturnType<(typeof client)['international-payments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalPaymentsInternationalPaymentIdQueryKey>
  >({
    queryKey: getInternationalPaymentsInternationalPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-payments'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalPaymentsInternationalPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentsInternationalPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalPaymentsInternationalPaymentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalPaymentsInternationalPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentsInternationalPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalPaymentsInternationalPaymentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['international-payments']>[0],
) {
  return [
    'international-payments',
    '/international-payments/{InternationalPaymentId}/payment-details',
    params,
  ] as const
}

export function getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: Parameters<
    ReturnType<(typeof client)['international-payments']>['payment-details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey>
  >({
    queryKey: getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-payments'](params)['payment-details'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  })
}

export function useInternationalPaymentsInternationalPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['international-payments']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalPaymentsInternationalPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['international-payments']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInternationalScheduledPaymentConsentsMutationKey() {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents',
    'POST',
  ] as const
}

export function getPostInternationalScheduledPaymentConsentsMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternationalScheduledPaymentConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['international-scheduled-payment-consents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostInternationalScheduledPaymentConsents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[0]
          options: Parameters<
            (typeof client)['international-scheduled-payment-consents']['post']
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
  const mutationDefaults = getPostInternationalScheduledPaymentConsentsMutationOptions<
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

export function getInternationalScheduledPaymentConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
) {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents/{ConsentId}',
    params,
  ] as const
}

export function getInternationalScheduledPaymentConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: Parameters<
    ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalScheduledPaymentConsentsConsentIdQueryKey>
  >({
    queryKey: getInternationalScheduledPaymentConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-scheduled-payment-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalScheduledPaymentConsentsConsentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalScheduledPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalScheduledPaymentConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalScheduledPaymentConsentsConsentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalScheduledPaymentConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalScheduledPaymentConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
) {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents/{ConsentId}/funds-confirmation',
    params,
  ] as const
}

export function getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['international-scheduled-payment-consents']
        >['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['international-scheduled-payment-consents']
        >['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: Parameters<
    ReturnType<
      (typeof client)['international-scheduled-payment-consents']
    >['funds-confirmation']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client)['international-scheduled-payment-consents']
          >['funds-confirmation']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey>
  >({
    queryKey: getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-scheduled-payment-consents'](params)[
        'funds-confirmation'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalScheduledPaymentConsentsConsentIdFundsConfirmation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['international-scheduled-payment-consents']
        >['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['international-scheduled-payment-consents']
        >['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['international-scheduled-payment-consents']
              >['funds-confirmation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['international-scheduled-payment-consents']
      >['funds-confirmation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalScheduledPaymentConsentsConsentIdFundsConfirmation<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['international-scheduled-payment-consents']
        >['funds-confirmation']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client)['international-scheduled-payment-consents']
        >['funds-confirmation']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['international-scheduled-payment-consents']
              >['funds-confirmation']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<
        (typeof client)['international-scheduled-payment-consents']
      >['funds-confirmation']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInternationalScheduledPaymentsMutationKey() {
  return ['international-scheduled-payments', '/international-scheduled-payments', 'POST'] as const
}

export function getPostInternationalScheduledPaymentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['international-scheduled-payments']['post']>[0]
      options: Parameters<(typeof client)['international-scheduled-payments']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternationalScheduledPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['international-scheduled-payments'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInternationalScheduledPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['international-scheduled-payments']['post']>[0]
          options: Parameters<(typeof client)['international-scheduled-payments']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInternationalScheduledPaymentsMutationOptions<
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

export function getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
) {
  return [
    'international-scheduled-payments',
    '/international-scheduled-payments/{InternationalScheduledPaymentId}',
    params,
  ] as const
}

export function getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: Parameters<ReturnType<(typeof client)['international-scheduled-payments']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey>
  >({
    queryKey: getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-scheduled-payments'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalScheduledPaymentsInternationalScheduledPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-scheduled-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalScheduledPaymentsInternationalScheduledPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-scheduled-payments']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
) {
  return [
    'international-scheduled-payments',
    '/international-scheduled-payments/{InternationalScheduledPaymentId}/payment-details',
    params,
  ] as const
}

export function getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: Parameters<
    ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey
    >
  >({
    queryKey:
      getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey(
        params,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-scheduled-payments'](params)[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['international-scheduled-payments']
              >['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<
                (typeof client)['international-scheduled-payments']
              >['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInternationalStandingOrderConsentsMutationKey() {
  return [
    'international-standing-order-consents',
    '/international-standing-order-consents',
    'POST',
  ] as const
}

export function getPostInternationalStandingOrderConsentsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['international-standing-order-consents']['post']>[0]
      options: Parameters<(typeof client)['international-standing-order-consents']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternationalStandingOrderConsentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['international-standing-order-consents'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function usePostInternationalStandingOrderConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['international-standing-order-consents']['post']>[0]
          options: Parameters<(typeof client)['international-standing-order-consents']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInternationalStandingOrderConsentsMutationOptions<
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

export function getInternationalStandingOrderConsentsConsentIdQueryKey(
  params: Parameters<(typeof client)['international-standing-order-consents']>[0],
) {
  return [
    'international-standing-order-consents',
    '/international-standing-order-consents/{ConsentId}',
    params,
  ] as const
}

export function getInternationalStandingOrderConsentsConsentIdQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-order-consents']>[0],
  options: Parameters<
    ReturnType<(typeof client)['international-standing-order-consents']>['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalStandingOrderConsentsConsentIdQueryKey>
  >({
    queryKey: getInternationalStandingOrderConsentsConsentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-standing-order-consents'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalStandingOrderConsentsConsentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-order-consents']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalStandingOrderConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-standing-order-consents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalStandingOrderConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalStandingOrderConsentsConsentId<
  TData = Extract<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-order-consents']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalStandingOrderConsentsConsentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-standing-order-consents']>['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalStandingOrderConsentsConsentIdQueryOptions<TData, TError>(
        params,
        clientOptions,
      ),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getPostInternationalStandingOrdersMutationKey() {
  return ['international-standing-orders', '/international-standing-orders', 'POST'] as const
}

export function getPostInternationalStandingOrdersMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client)['international-standing-orders']['post']>[0]
      options: Parameters<(typeof client)['international-standing-orders']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostInternationalStandingOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['international-standing-orders'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostInternationalStandingOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body: Parameters<(typeof client)['international-standing-orders']['post']>[0]
          options: Parameters<(typeof client)['international-standing-orders']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostInternationalStandingOrdersMutationOptions<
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

export function getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
) {
  return [
    'international-standing-orders',
    '/international-standing-orders/{InternationalStandingOrderPaymentId}',
    params,
  ] as const
}

export function getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: Parameters<ReturnType<(typeof client)['international-standing-orders']>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey>
  >({
    queryKey: getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey(params),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-standing-orders'](params).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalStandingOrdersInternationalStandingOrderPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-standing-orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalStandingOrdersInternationalStandingOrderPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey>
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<(typeof client)['international-standing-orders']>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
) {
  return [
    'international-standing-orders',
    '/international-standing-orders/{InternationalStandingOrderPaymentId}/payment-details',
    params,
  ] as const
}

export function getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryOptions<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: Parameters<
    ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
  >[0],
) {
  return queryOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
        >
      >,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<
      typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey
    >
  >({
    queryKey:
      getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey(
        params,
      ),
    queryFn: async ({ signal }) => {
      const { data, error } = await client['international-standing-orders'](params)[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  })
}

export function useInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: {
    query?: Omit<
      UseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}

export function useSuspenseInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails<
  TData = Extract<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
      >
    >,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: {
    query?: Omit<
      UseSuspenseQueryOptions<
        Extract<
          Awaited<
            ReturnType<
              ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
            >
          >,
          { error: null }
        >['data'],
        TError,
        TData,
        ReturnType<
          typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<
      ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
    >[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useSuspenseQuery(
    {
      ...getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params, clientOptions),
      ...queryOptions,
    },
    queryClient,
  )
}
