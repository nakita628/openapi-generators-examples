import { injectQuery, injectMutation, queryOptions, mutationOptions } from '@tanstack/angular-query'
import type { CreateQueryOptions, CreateMutationOptions } from '@tanstack/angular-query'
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

export function injectPostDomesticPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomesticPaymentConsentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDomesticPaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticPaymentConsentsConsentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDomesticPaymentConsentsConsentIdFundsConfirmation<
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
  params: () => Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticPaymentConsentsConsentIdFundsConfirmationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostDomesticPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomesticPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDomesticPaymentsDomesticPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['domestic-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticPaymentsDomesticPaymentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectDomesticPaymentsDomesticPaymentIdPaymentDetails<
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
  params: () => Parameters<(typeof client)['domestic-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticPaymentsDomesticPaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostDomesticScheduledPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomesticScheduledPaymentConsentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDomesticScheduledPaymentConsentsConsentId<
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
  params: () => Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticScheduledPaymentConsentsConsentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostDomesticScheduledPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomesticScheduledPaymentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDomesticScheduledPaymentsDomesticScheduledPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticScheduledPaymentsDomesticScheduledPaymentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails<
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
  params: () => Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostDomesticStandingOrderConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomesticStandingOrderConsentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDomesticStandingOrderConsentsConsentId<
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
  params: () => Parameters<(typeof client)['domestic-standing-order-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticStandingOrderConsentsConsentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostDomesticStandingOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostDomesticStandingOrdersMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectDomesticStandingOrdersDomesticStandingOrderId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticStandingOrdersDomesticStandingOrderIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails<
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
  params: () => Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostFilePaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFilePaymentConsentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectFilePaymentConsentsConsentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFilePaymentConsentsConsentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectFilePaymentConsentsConsentIdFile<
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
  params: () => Parameters<(typeof client)['file-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFilePaymentConsentsConsentIdFileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostFilePaymentConsentsConsentIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client)['file-payment-consents']>[0],
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFilePaymentConsentsConsentIdFileMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectPostFilePayments<
  TError = Exclude<Awaited<ReturnType<(typeof client)['file-payments']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostFilePaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectFilePaymentsFilePaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['file-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFilePaymentsFilePaymentIdQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectFilePaymentsFilePaymentIdPaymentDetails<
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
  params: () => Parameters<(typeof client)['file-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFilePaymentsFilePaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectFilePaymentsFilePaymentIdReportFile<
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
  params: () => Parameters<(typeof client)['file-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getFilePaymentsFilePaymentIdReportFileQueryOptions<TData, TError>(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostInternationalPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternationalPaymentConsentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectInternationalPaymentConsentsConsentId<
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
  params: () => Parameters<(typeof client)['international-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalPaymentConsentsConsentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectInternationalPaymentConsentsConsentIdFundsConfirmation<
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
  params: () => Parameters<(typeof client)['international-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalPaymentConsentsConsentIdFundsConfirmationQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostInternationalPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternationalPaymentsMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectInternationalPaymentsInternationalPaymentId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<(typeof client)['international-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalPaymentsInternationalPaymentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectInternationalPaymentsInternationalPaymentIdPaymentDetails<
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
  params: () => Parameters<(typeof client)['international-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalPaymentsInternationalPaymentIdPaymentDetailsQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostInternationalScheduledPaymentConsents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternationalScheduledPaymentConsentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectInternationalScheduledPaymentConsentsConsentId<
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
  params: () => Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalScheduledPaymentConsentsConsentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectInternationalScheduledPaymentConsentsConsentIdFundsConfirmation<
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
  params: () => Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalScheduledPaymentConsentsConsentIdFundsConfirmationQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostInternationalScheduledPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternationalScheduledPaymentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectInternationalScheduledPaymentsInternationalScheduledPaymentId<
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
  params: () => Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalScheduledPaymentsInternationalScheduledPaymentIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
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

export function injectInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails<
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
  params: () => Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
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

export function injectPostInternationalStandingOrderConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternationalStandingOrderConsentsMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectInternationalStandingOrderConsentsConsentId<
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
  params: () => Parameters<(typeof client)['international-standing-order-consents']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalStandingOrderConsentsConsentIdQueryOptions<TData, TError>(
        params(),
        clientOptions,
      ),
      ...query,
    }
  })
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

export function injectPostInternationalStandingOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      CreateMutationOptions<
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
) {
  return injectMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostInternationalStandingOrdersMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  })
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

export function injectInternationalStandingOrdersInternationalStandingOrderPaymentId<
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
  params: () => Parameters<(typeof client)['international-standing-orders']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalStandingOrdersInternationalStandingOrderPaymentIdQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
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

export function injectInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails<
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
  params: () => Parameters<(typeof client)['international-standing-orders']>[0],
  options: () => {
    query?: Omit<
      CreateQueryOptions<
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
) {
  return injectQuery(() => {
    const { query, options: clientOptions } = options()
    return {
      ...getInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsQueryOptions<
        TData,
        TError
      >(params(), clientOptions),
      ...query,
    }
  })
}
