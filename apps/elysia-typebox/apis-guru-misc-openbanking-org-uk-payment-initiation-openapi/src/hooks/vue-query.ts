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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payment-consents']>[0]>,
) {
  return [
    'domestic-payment-consents',
    '/domestic-payment-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getDomesticPaymentConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payment-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-payment-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticPaymentConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-payment-consents'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payment-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticPaymentConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticPaymentConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-payment-consents'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payment-consents']>[0]>,
) {
  return [
    'domestic-payment-consents',
    '/domestic-payment-consents/{ConsentId}/funds-confirmation',
    toValue(params),
  ] as const
}

export function getDomesticPaymentConsentsConsentIdFundsConfirmationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payment-consents']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-payment-consents'](toValue(params))[
        'funds-confirmation'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payment-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['domestic-payment-consents']
                >['funds-confirmation']['get']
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
                  (typeof client)['domestic-payment-consents']
                >['funds-confirmation']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDomesticPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-payment-consents'](toValue(params))[
          'funds-confirmation'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payments']>[0]>,
) {
  return ['domestic-payments', '/domestic-payments/{DomesticPaymentId}', toValue(params)] as const
}

export function getDomesticPaymentsDomesticPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payments']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-payments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticPaymentsDomesticPaymentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-payments'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticPaymentsDomesticPaymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticPaymentsDomesticPaymentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-payments'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payments']>[0]>,
) {
  return [
    'domestic-payments',
    '/domestic-payments/{DomesticPaymentId}/payment-details',
    toValue(params),
  ] as const
}

export function getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payments']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']
  >[0],
) {
  return {
    queryKey: computed(() => getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-payments'](toValue(params))[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-payments'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0]>,
) {
  return [
    'domestic-scheduled-payment-consents',
    '/domestic-scheduled-payment-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getDomesticScheduledPaymentConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticScheduledPaymentConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-scheduled-payment-consents'](
        toValue(params),
      ).get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticScheduledPaymentConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticScheduledPaymentConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-scheduled-payment-consents'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payments']>[0]>,
) {
  return [
    'domestic-scheduled-payments',
    '/domestic-scheduled-payments/{DomesticScheduledPaymentId}',
    toValue(params),
  ] as const
}

export function getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payments']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-scheduled-payments'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-scheduled-payments'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payments']>[0]>,
) {
  return [
    'domestic-scheduled-payments',
    '/domestic-scheduled-payments/{DomesticScheduledPaymentId}/payment-details',
    toValue(params),
  ] as const
}

export function getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payments']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-scheduled-payments'](toValue(params))[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-scheduled-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-scheduled-payments'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-order-consents']>[0]>,
) {
  return [
    'domestic-standing-order-consents',
    '/domestic-standing-order-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getDomesticStandingOrderConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-order-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticStandingOrderConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-standing-order-consents'](toValue(params)).get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-order-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticStandingOrderConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticStandingOrderConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-standing-order-consents'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-orders']>[0]>,
) {
  return [
    'domestic-standing-orders',
    '/domestic-standing-orders/{DomesticStandingOrderId}',
    toValue(params),
  ] as const
}

export function getDomesticStandingOrdersDomesticStandingOrderIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-orders']>[0]>,
  options: Parameters<ReturnType<(typeof client)['domestic-standing-orders']>['get']>[0],
) {
  return {
    queryKey: computed(() => getDomesticStandingOrdersDomesticStandingOrderIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-standing-orders'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-orders']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getDomesticStandingOrdersDomesticStandingOrderIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-standing-orders'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-orders']>[0]>,
) {
  return [
    'domestic-standing-orders',
    '/domestic-standing-orders/{DomesticStandingOrderId}/payment-details',
    toValue(params),
  ] as const
}

export function getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-orders']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['domestic-standing-orders'](toValue(params))[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['domestic-standing-orders']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['domestic-standing-orders'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>,
) {
  return ['file-payment-consents', '/file-payment-consents/{ConsentId}', toValue(params)] as const
}

export function getFilePaymentConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilePaymentConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['file-payment-consents'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilePaymentConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFilePaymentConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['file-payment-consents'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilePaymentConsentsConsentIdFileQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>,
) {
  return [
    'file-payment-consents',
    '/file-payment-consents/{ConsentId}/file',
    toValue(params),
  ] as const
}

export function getFilePaymentConsentsConsentIdFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilePaymentConsentsConsentIdFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['file-payment-consents'](toValue(params)).file.get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFilePaymentConsentsConsentIdFileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFilePaymentConsentsConsentIdFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['file-payment-consents'](toValue(params)).file.get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
>(params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>) {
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
      const { data, error } = await client['file-payment-consents'](toValue(params)).file.post(
        body,
        options,
      )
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payment-consents']>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<
              ReturnType<(typeof client)['file-payment-consents']>['file']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-payment-consents']>['file']['post']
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
) {
  return ['file-payments', '/file-payments/{FilePaymentId}', toValue(params)] as const
}

export function getFilePaymentsFilePaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
  options: Parameters<ReturnType<(typeof client)['file-payments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getFilePaymentsFilePaymentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['file-payments'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilePaymentsFilePaymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFilePaymentsFilePaymentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['file-payments'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilePaymentsFilePaymentIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
) {
  return [
    'file-payments',
    '/file-payments/{FilePaymentId}/payment-details',
    toValue(params),
  ] as const
}

export function getFilePaymentsFilePaymentIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
  options: Parameters<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilePaymentsFilePaymentIdPaymentDetailsQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['file-payments'](toValue(params))['payment-details'].get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getFilePaymentsFilePaymentIdPaymentDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFilePaymentsFilePaymentIdPaymentDetailsQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['file-payments'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getFilePaymentsFilePaymentIdReportFileQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
) {
  return ['file-payments', '/file-payments/{FilePaymentId}/report-file', toValue(params)] as const
}

export function getFilePaymentsFilePaymentIdReportFileQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
  options: Parameters<ReturnType<(typeof client)['file-payments']>['report-file']['get']>[0],
) {
  return {
    queryKey: computed(() => getFilePaymentsFilePaymentIdReportFileQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['file-payments'](toValue(params))['report-file'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['file-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getFilePaymentsFilePaymentIdReportFileQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getFilePaymentsFilePaymentIdReportFileQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['file-payments'](toValue(params))['report-file'].get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payment-consents']>[0]>,
) {
  return [
    'international-payment-consents',
    '/international-payment-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getInternationalPaymentConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payment-consents']>[0]>,
  options: Parameters<ReturnType<(typeof client)['international-payment-consents']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInternationalPaymentConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-payment-consents'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payment-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInternationalPaymentConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInternationalPaymentConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-payment-consents'](toValue(params)).get(
          { ...clientOptions, fetch: { ...clientOptions.fetch, signal } },
        )
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payment-consents']>[0]>,
) {
  return [
    'international-payment-consents',
    '/international-payment-consents/{ConsentId}/funds-confirmation',
    toValue(params),
  ] as const
}

export function getInternationalPaymentConsentsConsentIdFundsConfirmationQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payment-consents']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-payment-consents'](toValue(params))[
        'funds-confirmation'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payment-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<typeof getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternationalPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-payment-consents'](toValue(params))[
          'funds-confirmation'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payments']>[0]>,
) {
  return [
    'international-payments',
    '/international-payments/{InternationalPaymentId}',
    toValue(params),
  ] as const
}

export function getInternationalPaymentsInternationalPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payments']>[0]>,
  options: Parameters<ReturnType<(typeof client)['international-payments']>['get']>[0],
) {
  return {
    queryKey: computed(() => getInternationalPaymentsInternationalPaymentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-payments'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getInternationalPaymentsInternationalPaymentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInternationalPaymentsInternationalPaymentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-payments'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payments']>[0]>,
) {
  return [
    'international-payments',
    '/international-payments/{InternationalPaymentId}/payment-details',
    toValue(params),
  ] as const
}

export function getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payments']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['international-payments']>['payment-details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-payments'](toValue(params))[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['international-payments']>['payment-details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-payments'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>
            >,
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['international-scheduled-payment-consents']>[0]
  >,
) {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getInternationalScheduledPaymentConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['international-scheduled-payment-consents']>[0]
  >,
  options: Parameters<
    ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInternationalScheduledPaymentConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-scheduled-payment-consents'](
        toValue(params),
      ).get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['international-scheduled-payment-consents']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInternationalScheduledPaymentConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInternationalScheduledPaymentConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-scheduled-payment-consents'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['international-scheduled-payment-consents']>[0]
  >,
) {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents/{ConsentId}/funds-confirmation',
    toValue(params),
  ] as const
}

export function getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryOptions(
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['international-scheduled-payment-consents']>[0]
  >,
  options: Parameters<
    ReturnType<
      (typeof client)['international-scheduled-payment-consents']
    >['funds-confirmation']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-scheduled-payment-consents'](
        toValue(params),
      )['funds-confirmation'].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<
    Parameters<(typeof client)['international-scheduled-payment-consents']>[0]
  >,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-scheduled-payment-consents'](
          toValue(params),
        )['funds-confirmation'].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-scheduled-payments']>[0]>,
) {
  return [
    'international-scheduled-payments',
    '/international-scheduled-payments/{InternationalScheduledPaymentId}',
    toValue(params),
  ] as const
}

export function getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-scheduled-payments']>[0]>,
  options: Parameters<ReturnType<(typeof client)['international-scheduled-payments']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-scheduled-payments'](toValue(params)).get(
        { ...options, fetch: { ...options.fetch, signal } },
      )
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-scheduled-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-scheduled-payments'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-scheduled-payments']>[0]>,
) {
  return [
    'international-scheduled-payments',
    '/international-scheduled-payments/{InternationalScheduledPaymentId}/payment-details',
    toValue(params),
  ] as const
}

export function getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-scheduled-payments']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey(
        params,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-scheduled-payments'](toValue(params))[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-scheduled-payments']>[0]>,
  options: {
    query?: Omit<
      Extract<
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
          ReturnType<
            typeof getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryKey(
          params,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-scheduled-payments'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-order-consents']>[0]>,
) {
  return [
    'international-standing-order-consents',
    '/international-standing-order-consents/{ConsentId}',
    toValue(params),
  ] as const
}

export function getInternationalStandingOrderConsentsConsentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-order-consents']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['international-standing-order-consents']>['get']
  >[0],
) {
  return {
    queryKey: computed(() => getInternationalStandingOrderConsentsConsentIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-standing-order-consents'](
        toValue(params),
      ).get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-order-consents']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['international-standing-order-consents']>['get']
              >
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<
                ReturnType<(typeof client)['international-standing-order-consents']>['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<typeof getInternationalStandingOrderConsentsConsentIdQueryKey>
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() => getInternationalStandingOrderConsentsConsentIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-standing-order-consents'](
          toValue(params),
        ).get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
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
      Extract<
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
        { mutationFn?: unknown }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-orders']>[0]>,
) {
  return [
    'international-standing-orders',
    '/international-standing-orders/{InternationalStandingOrderPaymentId}',
    toValue(params),
  ] as const
}

export function getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-orders']>[0]>,
  options: Parameters<ReturnType<(typeof client)['international-standing-orders']>['get']>[0],
) {
  return {
    queryKey: computed(() =>
      getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey(params),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-standing-orders'](toValue(params)).get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-orders']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<
              ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryKey(params),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-standing-orders'](toValue(params)).get({
          ...clientOptions,
          fetch: { ...clientOptions.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-orders']>[0]>,
) {
  return [
    'international-standing-orders',
    '/international-standing-orders/{InternationalStandingOrderPaymentId}/payment-details',
    toValue(params),
  ] as const
}

export function getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryOptions(
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-orders']>[0]>,
  options: Parameters<
    ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
  >[0],
) {
  return {
    queryKey: computed(() =>
      getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey(
        params,
      ),
    ),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client['international-standing-orders'](toValue(params))[
        'payment-details'
      ].get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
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
  params: MaybeRefOrGetter<Parameters<(typeof client)['international-standing-orders']>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client)['international-standing-orders']
                >['payment-details']['get']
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
                  (typeof client)['international-standing-orders']
                >['payment-details']['get']
              >
            >,
            { error: null }
          >['data'],
          ReturnType<
            typeof getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey
          >
        >,
        { queryKey: unknown }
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
      ...queryOptions,
      queryKey: computed(() =>
        getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryKey(
          params,
        ),
      ),
      queryFn: async ({ signal }) => {
        const { data, error } = await client['international-standing-orders'](toValue(params))[
          'payment-details'
        ].get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}
