import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostDomesticPaymentConsentsKey() {
  return ['domestic-payment-consents', '/domestic-payment-consents', 'POST'] as const
}

export function usePostDomesticPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-payment-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticPaymentConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-payment-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-payment-consents']['post']>[0]
        options: Parameters<(typeof client)['domestic-payment-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-payment-consents']['post']>[0]
            options: Parameters<(typeof client)['domestic-payment-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-payment-consents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticPaymentConsentsConsentIdKey(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
) {
  return ['domestic-payment-consents', '/domestic-payment-consents/{ConsentId}', params] as const
}

export function useGetDomesticPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-payment-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-payment-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomesticPaymentConsentsConsentIdFundsConfirmationKey(
  params: Parameters<(typeof client)['domestic-payment-consents']>[0],
) {
  return [
    'domestic-payment-consents',
    '/domestic-payment-consents/{ConsentId}/funds-confirmation',
    params,
  ] as const
}

export function useGetDomesticPaymentConsentsConsentIdFundsConfirmation<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentConsentsConsentIdFundsConfirmationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-payment-consents'](params)['funds-confirmation'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticPaymentConsentsConsentIdFundsConfirmation<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentConsentsConsentIdFundsConfirmationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-payment-consents']>['funds-confirmation']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-payment-consents'](params)['funds-confirmation'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomesticPaymentsKey() {
  return ['domestic-payments', '/domestic-payments', 'POST'] as const
}

export function usePostDomesticPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-payments']['post']>[0]
      options: Parameters<(typeof client)['domestic-payments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-payments']['post']>[0]
        options: Parameters<(typeof client)['domestic-payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-payments']['post']>[0]
            options: Parameters<(typeof client)['domestic-payments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-payments'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticPaymentsDomesticPaymentIdKey(
  params: Parameters<(typeof client)['domestic-payments']>[0],
) {
  return ['domestic-payments', '/domestic-payments/{DomesticPaymentId}', params] as const
}

export function useGetDomesticPaymentsDomesticPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentsDomesticPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticPaymentsDomesticPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentsDomesticPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomesticPaymentsDomesticPaymentIdPaymentDetailsKey(
  params: Parameters<(typeof client)['domestic-payments']>[0],
) {
  return [
    'domestic-payments',
    '/domestic-payments/{DomesticPaymentId}/payment-details',
    params,
  ] as const
}

export function useGetDomesticPaymentsDomesticPaymentIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentsDomesticPaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticPaymentsDomesticPaymentIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticPaymentsDomesticPaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-payments']>['payment-details']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomesticScheduledPaymentConsentsKey() {
  return [
    'domestic-scheduled-payment-consents',
    '/domestic-scheduled-payment-consents',
    'POST',
  ] as const
}

export function usePostDomesticScheduledPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticScheduledPaymentConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-scheduled-payment-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[0]
        options: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[0]
            options: Parameters<(typeof client)['domestic-scheduled-payment-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-scheduled-payment-consents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticScheduledPaymentConsentsConsentIdKey(
  params: Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
) {
  return [
    'domestic-scheduled-payment-consents',
    '/domestic-scheduled-payment-consents/{ConsentId}',
    params,
  ] as const
}

export function useGetDomesticScheduledPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticScheduledPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-scheduled-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticScheduledPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticScheduledPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['domestic-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-scheduled-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomesticScheduledPaymentsKey() {
  return ['domestic-scheduled-payments', '/domestic-scheduled-payments', 'POST'] as const
}

export function usePostDomesticScheduledPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[0]
      options: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticScheduledPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-scheduled-payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[0]
        options: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[0]
            options: Parameters<(typeof client)['domestic-scheduled-payments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-scheduled-payments'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticScheduledPaymentsDomesticScheduledPaymentIdKey(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
) {
  return [
    'domestic-scheduled-payments',
    '/domestic-scheduled-payments/{DomesticScheduledPaymentId}',
    params,
  ] as const
}

export function useGetDomesticScheduledPaymentsDomesticScheduledPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticScheduledPaymentsDomesticScheduledPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-scheduled-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticScheduledPaymentsDomesticScheduledPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticScheduledPaymentsDomesticScheduledPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-scheduled-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsKey(
  params: Parameters<(typeof client)['domestic-scheduled-payments']>[0],
) {
  return [
    'domestic-scheduled-payments',
    '/domestic-scheduled-payments/{DomesticScheduledPaymentId}/payment-details',
    params,
  ] as const
}

export function useGetDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-scheduled-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetails<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticScheduledPaymentsDomesticScheduledPaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-scheduled-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-scheduled-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomesticStandingOrderConsentsKey() {
  return ['domestic-standing-order-consents', '/domestic-standing-order-consents', 'POST'] as const
}

export function usePostDomesticStandingOrderConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[0]
      options: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticStandingOrderConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-standing-order-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[0]
        options: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[0]
            options: Parameters<(typeof client)['domestic-standing-order-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-standing-order-consents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticStandingOrderConsentsConsentIdKey(
  params: Parameters<(typeof client)['domestic-standing-order-consents']>[0],
) {
  return [
    'domestic-standing-order-consents',
    '/domestic-standing-order-consents/{ConsentId}',
    params,
  ] as const
}

export function useGetDomesticStandingOrderConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-order-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticStandingOrderConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-standing-order-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticStandingOrderConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-order-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticStandingOrderConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-order-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-standing-order-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostDomesticStandingOrdersKey() {
  return ['domestic-standing-orders', '/domestic-standing-orders', 'POST'] as const
}

export function usePostDomesticStandingOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['domestic-standing-orders']['post']>[0]
      options: Parameters<(typeof client)['domestic-standing-orders']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDomesticStandingOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['domestic-standing-orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['domestic-standing-orders']['post']>[0]
        options: Parameters<(typeof client)['domestic-standing-orders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['domestic-standing-orders']['post']>[0]
            options: Parameters<(typeof client)['domestic-standing-orders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['domestic-standing-orders'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetDomesticStandingOrdersDomesticStandingOrderIdKey(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
) {
  return [
    'domestic-standing-orders',
    '/domestic-standing-orders/{DomesticStandingOrderId}',
    params,
  ] as const
}

export function useGetDomesticStandingOrdersDomesticStandingOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-standing-orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticStandingOrdersDomesticStandingOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-standing-orders'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticStandingOrdersDomesticStandingOrderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['domestic-standing-orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticStandingOrdersDomesticStandingOrderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['domestic-standing-orders'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsKey(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
) {
  return [
    'domestic-standing-orders',
    '/domestic-standing-orders/{DomesticStandingOrderId}/payment-details',
    params,
  ] as const
}

export function useGetDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-standing-orders'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetDomesticStandingOrdersDomesticStandingOrderIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['domestic-standing-orders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetDomesticStandingOrdersDomesticStandingOrderIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['domestic-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['domestic-standing-orders'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilePaymentConsentsKey() {
  return ['file-payment-consents', '/file-payment-consents', 'POST'] as const
}

export function usePostFilePaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['file-payment-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilePaymentConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-payment-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-payment-consents']['post']>[0]
        options: Parameters<(typeof client)['file-payment-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-payment-consents']['post']>[0]
            options: Parameters<(typeof client)['file-payment-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-payment-consents'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilePaymentConsentsConsentIdKey(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
) {
  return ['file-payment-consents', '/file-payment-consents/{ConsentId}', params] as const
}

export function useGetFilePaymentConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilePaymentConsentsConsentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilePaymentConsentsConsentIdFileKey(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
) {
  return ['file-payment-consents', '/file-payment-consents/{ConsentId}/file', params] as const
}

export function useGetFilePaymentConsentsConsentIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentConsentsConsentIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['file-payment-consents'](params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilePaymentConsentsConsentIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentConsentsConsentIdFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['file-payment-consents'](params).file.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostFilePaymentConsentsConsentIdFileKey() {
  return ['file-payment-consents', '/file-payment-consents/{ConsentId}/file', 'POST'] as const
}

export function usePostFilePaymentConsentsConsentIdFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payment-consents']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilePaymentConsentsConsentIdFileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>[0]
        options: Parameters<ReturnType<(typeof client)['file-payment-consents']>['file']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<
              ReturnType<(typeof client)['file-payment-consents']>['file']['post']
            >[0]
            options: Parameters<
              ReturnType<(typeof client)['file-payment-consents']>['file']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['file-payment-consents'](params).file.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostFilePaymentsKey() {
  return ['file-payments', '/file-payments', 'POST'] as const
}

export function usePostFilePayments<
  TError = Exclude<Awaited<ReturnType<(typeof client)['file-payments']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<(typeof client)['file-payments']['post']>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['file-payments']['post']>[0]
      options: Parameters<(typeof client)['file-payments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostFilePaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['file-payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['file-payments']['post']>[0]
        options: Parameters<(typeof client)['file-payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['file-payments']['post']>[0]
            options: Parameters<(typeof client)['file-payments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['file-payments'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetFilePaymentsFilePaymentIdKey(
  params: Parameters<(typeof client)['file-payments']>[0],
) {
  return ['file-payments', '/file-payments/{FilePaymentId}', params] as const
}

export function useGetFilePaymentsFilePaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentsFilePaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilePaymentsFilePaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentsFilePaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['file-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilePaymentsFilePaymentIdPaymentDetailsKey(
  params: Parameters<(typeof client)['file-payments']>[0],
) {
  return ['file-payments', '/file-payments/{FilePaymentId}/payment-details', params] as const
}

export function useGetFilePaymentsFilePaymentIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentsFilePaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['file-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilePaymentsFilePaymentIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentsFilePaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['payment-details']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['file-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetFilePaymentsFilePaymentIdReportFileKey(
  params: Parameters<(typeof client)['file-payments']>[0],
) {
  return ['file-payments', '/file-payments/{FilePaymentId}/report-file', params] as const
}

export function useGetFilePaymentsFilePaymentIdReportFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payments']>['report-file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentsFilePaymentIdReportFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['file-payments'](params)['report-file'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetFilePaymentsFilePaymentIdReportFile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['file-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['file-payments']>['report-file']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetFilePaymentsFilePaymentIdReportFileKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['file-payments']>['report-file']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['file-payments'](params)['report-file'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInternationalPaymentConsentsKey() {
  return ['international-payment-consents', '/international-payment-consents', 'POST'] as const
}

export function usePostInternationalPaymentConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['international-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['international-payment-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInternationalPaymentConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['international-payment-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['international-payment-consents']['post']>[0]
        options: Parameters<(typeof client)['international-payment-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['international-payment-consents']['post']>[0]
            options: Parameters<(typeof client)['international-payment-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['international-payment-consents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInternationalPaymentConsentsConsentIdKey(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
) {
  return [
    'international-payment-consents',
    '/international-payment-consents/{ConsentId}',
    params,
  ] as const
}

export function useGetInternationalPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-payment-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-payment-consents']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payment-consents']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternationalPaymentConsentsConsentIdFundsConfirmationKey(
  params: Parameters<(typeof client)['international-payment-consents']>[0],
) {
  return [
    'international-payment-consents',
    '/international-payment-consents/{ConsentId}/funds-confirmation',
    params,
  ] as const
}

export function useGetInternationalPaymentConsentsConsentIdFundsConfirmation<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentConsentsConsentIdFundsConfirmationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-payment-consents'](params)['funds-confirmation'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalPaymentConsentsConsentIdFundsConfirmation<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-payment-consents']>['funds-confirmation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentConsentsConsentIdFundsConfirmationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-payment-consents'](params)['funds-confirmation'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInternationalPaymentsKey() {
  return ['international-payments', '/international-payments', 'POST'] as const
}

export function usePostInternationalPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-payments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['international-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['international-payments']['post']>[0]
      options: Parameters<(typeof client)['international-payments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInternationalPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['international-payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['international-payments']['post']>[0]
        options: Parameters<(typeof client)['international-payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['international-payments']['post']>[0]
            options: Parameters<(typeof client)['international-payments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['international-payments'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInternationalPaymentsInternationalPaymentIdKey(
  params: Parameters<(typeof client)['international-payments']>[0],
) {
  return [
    'international-payments',
    '/international-payments/{InternationalPaymentId}',
    params,
  ] as const
}

export function useGetInternationalPaymentsInternationalPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentsInternationalPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['international-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalPaymentsInternationalPaymentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentsInternationalPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client['international-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternationalPaymentsInternationalPaymentIdPaymentDetailsKey(
  params: Parameters<(typeof client)['international-payments']>[0],
) {
  return [
    'international-payments',
    '/international-payments/{InternationalPaymentId}/payment-details',
    params,
  ] as const
}

export function useGetInternationalPaymentsInternationalPaymentIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentsInternationalPaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalPaymentsInternationalPaymentIdPaymentDetails<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-payments']>['payment-details']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalPaymentsInternationalPaymentIdPaymentDetailsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-payments']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-payments'](params)['payment-details'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInternationalScheduledPaymentConsentsKey() {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents',
    'POST',
  ] as const
}

export function usePostInternationalScheduledPaymentConsents<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[0]
      options: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInternationalScheduledPaymentConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['international-scheduled-payment-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[0]
        options: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['international-scheduled-payment-consents']['post']>[0]
            options: Parameters<
              (typeof client)['international-scheduled-payment-consents']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client['international-scheduled-payment-consents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInternationalScheduledPaymentConsentsConsentIdKey(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
) {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents/{ConsentId}',
    params,
  ] as const
}

export function useGetInternationalScheduledPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalScheduledPaymentConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-scheduled-payment-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payment-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternationalScheduledPaymentConsentsConsentIdFundsConfirmationKey(
  params: Parameters<(typeof client)['international-scheduled-payment-consents']>[0],
) {
  return [
    'international-scheduled-payment-consents',
    '/international-scheduled-payment-consents/{ConsentId}/funds-confirmation',
    params,
  ] as const
}

export function useGetInternationalScheduledPaymentConsentsConsentIdFundsConfirmation<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['international-scheduled-payment-consents']
      >['funds-confirmation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentConsentsConsentIdFundsConfirmationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payment-consents'](params)[
            'funds-confirmation'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalScheduledPaymentConsentsConsentIdFundsConfirmation<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client)['international-scheduled-payment-consents']
      >['funds-confirmation']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentConsentsConsentIdFundsConfirmationKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payment-consents'](params)[
            'funds-confirmation'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInternationalScheduledPaymentsKey() {
  return ['international-scheduled-payments', '/international-scheduled-payments', 'POST'] as const
}

export function usePostInternationalScheduledPayments<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['international-scheduled-payments']['post']>[0]
      options: Parameters<(typeof client)['international-scheduled-payments']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInternationalScheduledPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['international-scheduled-payments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['international-scheduled-payments']['post']>[0]
        options: Parameters<(typeof client)['international-scheduled-payments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['international-scheduled-payments']['post']>[0]
            options: Parameters<(typeof client)['international-scheduled-payments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['international-scheduled-payments'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInternationalScheduledPaymentsInternationalScheduledPaymentIdKey(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
) {
  return [
    'international-scheduled-payments',
    '/international-scheduled-payments/{InternationalScheduledPaymentId}',
    params,
  ] as const
}

export function useGetInternationalScheduledPaymentsInternationalScheduledPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-scheduled-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentsInternationalScheduledPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalScheduledPaymentsInternationalScheduledPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-scheduled-payments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentsInternationalScheduledPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-scheduled-payments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payments'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsKey(
  params: Parameters<(typeof client)['international-scheduled-payments']>[0],
) {
  return [
    'international-scheduled-payments',
    '/international-scheduled-payments/{InternationalScheduledPaymentId}/payment-details',
    params,
  ] as const
}

export function useGetInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payments'](params)['payment-details'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetails<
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
    swr?: SWRConfiguration<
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
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-scheduled-payments']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalScheduledPaymentsInternationalScheduledPaymentIdPaymentDetailsKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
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
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-scheduled-payments'](params)['payment-details'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInternationalStandingOrderConsentsKey() {
  return [
    'international-standing-order-consents',
    '/international-standing-order-consents',
    'POST',
  ] as const
}

export function usePostInternationalStandingOrderConsents<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['international-standing-order-consents']['post']>[0]
      options: Parameters<(typeof client)['international-standing-order-consents']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInternationalStandingOrderConsentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['international-standing-order-consents']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['international-standing-order-consents']['post']>[0]
        options: Parameters<(typeof client)['international-standing-order-consents']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['international-standing-order-consents']['post']>[0]
            options: Parameters<(typeof client)['international-standing-order-consents']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['international-standing-order-consents'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInternationalStandingOrderConsentsConsentIdKey(
  params: Parameters<(typeof client)['international-standing-order-consents']>[0],
) {
  return [
    'international-standing-order-consents',
    '/international-standing-order-consents/{ConsentId}',
    params,
  ] as const
}

export function useGetInternationalStandingOrderConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-order-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-standing-order-consents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalStandingOrderConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-standing-order-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalStandingOrderConsentsConsentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-order-consents']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-standing-order-consents']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalStandingOrderConsentsConsentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client)['international-standing-order-consents']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-standing-order-consents'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostInternationalStandingOrdersKey() {
  return ['international-standing-orders', '/international-standing-orders', 'POST'] as const
}

export function usePostInternationalStandingOrders<
  TError = Exclude<
    Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client)['international-standing-orders']['post']>[0]
      options: Parameters<(typeof client)['international-standing-orders']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostInternationalStandingOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['international-standing-orders']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client)['international-standing-orders']['post']>[0]
        options: Parameters<(typeof client)['international-standing-orders']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client)['international-standing-orders']['post']>[0]
            options: Parameters<(typeof client)['international-standing-orders']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['international-standing-orders'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetInternationalStandingOrdersInternationalStandingOrderPaymentIdKey(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
) {
  return [
    'international-standing-orders',
    '/international-standing-orders/{InternationalStandingOrderPaymentId}',
    params,
  ] as const
}

export function useGetInternationalStandingOrdersInternationalStandingOrderPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-standing-orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalStandingOrdersInternationalStandingOrderPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-standing-orders'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalStandingOrdersInternationalStandingOrderPaymentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<(typeof client)['international-standing-orders']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalStandingOrdersInternationalStandingOrderPaymentIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client)['international-standing-orders']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-standing-orders'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsKey(
  params: Parameters<(typeof client)['international-standing-orders']>[0],
) {
  return [
    'international-standing-orders',
    '/international-standing-orders/{InternationalStandingOrderPaymentId}/payment-details',
    params,
  ] as const
}

export function useGetInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-standing-orders'](params)['payment-details'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetails<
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
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetInternationalStandingOrdersInternationalStandingOrderPaymentIdPaymentDetailsKey(
            params,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client)['international-standing-orders']>['payment-details']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client['international-standing-orders'](params)['payment-details'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
