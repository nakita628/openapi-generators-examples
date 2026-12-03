import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApplePayKey() {
  return ['applePay'] as const
}

export function getCalculateTaxKey() {
  return ['calculateTax'] as const
}

export function getCancelsKey() {
  return ['cancels'] as const
}

export function getCardDetailsKey() {
  return ['cardDetails'] as const
}

export function getDonationCampaignsKey() {
  return ['donationCampaigns'] as const
}

export function getDonationsKey() {
  return ['donations'] as const
}

export function getForwardKey() {
  return ['forward'] as const
}

export function getOrdersKey() {
  return ['orders'] as const
}

export function getOriginKeysKey() {
  return ['originKeys'] as const
}

export function getPaymentLinksKey() {
  return ['paymentLinks'] as const
}

export function getPaymentMethodsKey() {
  return ['paymentMethods'] as const
}

export function getPaymentsKey() {
  return ['payments'] as const
}

export function getPaypalKey() {
  return ['paypal'] as const
}

export function getSessionsKey() {
  return ['sessions'] as const
}

export function getStoredPaymentMethodsKey() {
  return ['storedPaymentMethods'] as const
}

export function getValidateShopperIdKey() {
  return ['validateShopperId'] as const
}

export function getVerifyShopperTaxIdentificationKey() {
  return ['verifyShopperTaxIdentification'] as const
}

export function getPostApplePaySessionsKey() {
  return ['applePay', '/applePay/sessions', 'POST'] as const
}

export function usePostApplePaySessions<
  TError = Exclude<Awaited<ReturnType<typeof client.applePay.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.applePay.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.applePay.sessions.post>[0]
      options?: Parameters<typeof client.applePay.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApplePaySessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.applePay.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.applePay.sessions.post>[0]
        options?: Parameters<typeof client.applePay.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.applePay.sessions.post>[0]
            options?: Parameters<typeof client.applePay.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.applePay.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCancelsKey() {
  return ['cancels', '/cancels', 'POST'] as const
}

export function usePostCancels<
  TError = Exclude<Awaited<ReturnType<typeof client.cancels.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cancels.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cancels.post>[0]
      options?: Parameters<typeof client.cancels.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCancelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cancels.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cancels.post>[0]
        options?: Parameters<typeof client.cancels.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cancels.post>[0]
            options?: Parameters<typeof client.cancels.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cancels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCardDetailsKey() {
  return ['cardDetails', '/cardDetails', 'POST'] as const
}

export function usePostCardDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.cardDetails.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.cardDetails.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.cardDetails.post>[0]
      options?: Parameters<typeof client.cardDetails.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCardDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.cardDetails.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.cardDetails.post>[0]
        options?: Parameters<typeof client.cardDetails.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.cardDetails.post>[0]
            options?: Parameters<typeof client.cardDetails.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.cardDetails.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDonationCampaignsKey() {
  return ['donationCampaigns', '/donationCampaigns', 'POST'] as const
}

export function usePostDonationCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.donationCampaigns.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.donationCampaigns.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.donationCampaigns.post>[0]
      options?: Parameters<typeof client.donationCampaigns.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDonationCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.donationCampaigns.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.donationCampaigns.post>[0]
        options?: Parameters<typeof client.donationCampaigns.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.donationCampaigns.post>[0]
            options?: Parameters<typeof client.donationCampaigns.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.donationCampaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostDonationsKey() {
  return ['donations', '/donations', 'POST'] as const
}

export function usePostDonations<
  TError = Exclude<Awaited<ReturnType<typeof client.donations.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.donations.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.donations.post>[0]
      options?: Parameters<typeof client.donations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostDonationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.donations.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.donations.post>[0]
        options?: Parameters<typeof client.donations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.donations.post>[0]
            options?: Parameters<typeof client.donations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.donations.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostForwardKey() {
  return ['forward', '/forward', 'POST'] as const
}

export function usePostForward<
  TError = Exclude<Awaited<ReturnType<typeof client.forward.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.forward.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.forward.post>[0]
      options?: Parameters<typeof client.forward.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostForwardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.forward.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.forward.post>[0]
        options?: Parameters<typeof client.forward.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.forward.post>[0]
            options?: Parameters<typeof client.forward.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.forward.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersKey() {
  return ['orders', '/orders', 'POST'] as const
}

export function usePostOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.post>[0]
      options?: Parameters<typeof client.orders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.post>[0]
        options?: Parameters<typeof client.orders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.post>[0]
            options?: Parameters<typeof client.orders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOrdersCancelKey() {
  return ['orders', '/orders/cancel', 'POST'] as const
}

export function usePostOrdersCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.cancel.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.orders.cancel.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.orders.cancel.post>[0]
      options?: Parameters<typeof client.orders.cancel.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOrdersCancelKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.orders.cancel.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.orders.cancel.post>[0]
        options?: Parameters<typeof client.orders.cancel.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.orders.cancel.post>[0]
            options?: Parameters<typeof client.orders.cancel.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.orders.cancel.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostOriginKeysKey() {
  return ['originKeys', '/originKeys', 'POST'] as const
}

export function usePostOriginKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.originKeys.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.originKeys.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.originKeys.post>[0]
      options?: Parameters<typeof client.originKeys.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostOriginKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.originKeys.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.originKeys.post>[0]
        options?: Parameters<typeof client.originKeys.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.originKeys.post>[0]
            options?: Parameters<typeof client.originKeys.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.originKeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentLinksKey() {
  return ['paymentLinks', '/paymentLinks', 'POST'] as const
}

export function usePostPaymentLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentLinks.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.paymentLinks.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paymentLinks.post>[0]
      options?: Parameters<typeof client.paymentLinks.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentLinksKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.paymentLinks.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paymentLinks.post>[0]
        options?: Parameters<typeof client.paymentLinks.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paymentLinks.post>[0]
            options?: Parameters<typeof client.paymentLinks.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentLinks.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPaymentLinksLinkIdKey(params: Parameters<typeof client.paymentLinks>[0]) {
  return ['paymentLinks', '/paymentLinks/{linkId}', params] as const
}

export function useGetPaymentLinksLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentLinks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentLinks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentLinksLinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentLinks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPaymentLinksLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentLinks>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.paymentLinks>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPaymentLinksLinkIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.paymentLinks(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchPaymentLinksLinkIdKey() {
  return ['paymentLinks', '/paymentLinks/{linkId}', 'PATCH'] as const
}

export function usePatchPaymentLinksLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['patch']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.paymentLinks>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchPaymentLinksLinkIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentLinks(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentMethodsKey() {
  return ['paymentMethods', '/paymentMethods', 'POST'] as const
}

export function usePostPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paymentMethods.post>[0]
      options?: Parameters<typeof client.paymentMethods.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paymentMethods.post>[0]
        options?: Parameters<typeof client.paymentMethods.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paymentMethods.post>[0]
            options?: Parameters<typeof client.paymentMethods.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentMethods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentMethodsBalanceKey() {
  return ['paymentMethods', '/paymentMethods/balance', 'POST'] as const
}

export function usePostPaymentMethodsBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.balance.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.paymentMethods.balance.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paymentMethods.balance.post>[0]
      options?: Parameters<typeof client.paymentMethods.balance.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentMethodsBalanceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.paymentMethods.balance.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paymentMethods.balance.post>[0]
        options?: Parameters<typeof client.paymentMethods.balance.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paymentMethods.balance.post>[0]
            options?: Parameters<typeof client.paymentMethods.balance.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paymentMethods.balance.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsKey() {
  return ['payments', '/payments', 'POST'] as const
}

export function usePostPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.post>[0]
      options?: Parameters<typeof client.payments.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.post>[0]
        options?: Parameters<typeof client.payments.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.post>[0]
            options?: Parameters<typeof client.payments.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsDetailsKey() {
  return ['payments', '/payments/details', 'POST'] as const
}

export function usePostPaymentsDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.details.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.payments.details.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.payments.details.post>[0]
      options?: Parameters<typeof client.payments.details.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.payments.details.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.payments.details.post>[0]
        options?: Parameters<typeof client.payments.details.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.payments.details.post>[0]
            options?: Parameters<typeof client.payments.details.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments.details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsPaymentPspReferenceAmountUpdatesKey() {
  return ['payments', '/payments/{paymentPspReference}/amountUpdates', 'POST'] as const
}

export function usePostPaymentsPaymentPspReferenceAmountUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['amountUpdates']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['amountUpdates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsPaymentPspReferenceAmountUpdatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['amountUpdates']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .payments(params)
          .amountUpdates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsPaymentPspReferenceCancelsKey() {
  return ['payments', '/payments/{paymentPspReference}/cancels', 'POST'] as const
}

export function usePostPaymentsPaymentPspReferenceCancels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['cancels']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['cancels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsPaymentPspReferenceCancelsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['cancels']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments(params).cancels.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsPaymentPspReferenceCapturesKey() {
  return ['payments', '/payments/{paymentPspReference}/captures', 'POST'] as const
}

export function usePostPaymentsPaymentPspReferenceCaptures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['captures']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['captures']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['captures']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['captures']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsPaymentPspReferenceCapturesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['captures']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['captures']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['captures']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payments>['captures']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['captures']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments(params).captures.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsPaymentPspReferenceRefundsKey() {
  return ['payments', '/payments/{paymentPspReference}/refunds', 'POST'] as const
}

export function usePostPaymentsPaymentPspReferenceRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['refunds']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsPaymentPspReferenceRefundsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['refunds']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments(params).refunds.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaymentsPaymentPspReferenceReversalsKey() {
  return ['payments', '/payments/{paymentPspReference}/reversals', 'POST'] as const
}

export function usePostPaymentsPaymentPspReferenceReversals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['reversals']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.payments>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['reversals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaymentsPaymentPspReferenceReversalsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.payments>['reversals']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[0]
        options?: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.payments(params).reversals.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostPaypalUpdateOrderKey() {
  return ['paypal', '/paypal/updateOrder', 'POST'] as const
}

export function usePostPaypalUpdateOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.paypal.updateOrder.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.paypal.updateOrder.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.paypal.updateOrder.post>[0]
      options?: Parameters<typeof client.paypal.updateOrder.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPaypalUpdateOrderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.paypal.updateOrder.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.paypal.updateOrder.post>[0]
        options?: Parameters<typeof client.paypal.updateOrder.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.paypal.updateOrder.post>[0]
            options?: Parameters<typeof client.paypal.updateOrder.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.paypal.updateOrder.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSessionsKey() {
  return ['sessions', '/sessions', 'POST'] as const
}

export function usePostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options?: Parameters<typeof client.sessions.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSessionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.sessions.post>[0]
        options?: Parameters<typeof client.sessions.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.sessions.post>[0]
            options?: Parameters<typeof client.sessions.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSessionsSessionIdKey(
  params: Parameters<typeof client.sessions>[0],
  options: Parameters<ReturnType<typeof client.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/{sessionId}', params, keyArgs] as const
}

export function useGetSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsSessionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSessionsSessionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.sessions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPatchSessionsSessionIdKey() {
  return ['sessions', '/sessions/{sessionId}', 'PATCH'] as const
}

export function usePatchSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>['error'], null>,
>(
  params: Parameters<typeof client.sessions>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchSessionsSessionIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
        options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
          }
        },
      ) => {
        const { data, error } = await client.sessions(params).patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetStoredPaymentMethodsKey(
  options?: Parameters<typeof client.storedPaymentMethods.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storedPaymentMethods', '/storedPaymentMethods', keyArgs] as const
}

export function useGetStoredPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.storedPaymentMethods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.storedPaymentMethods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.storedPaymentMethods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoredPaymentMethodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.storedPaymentMethods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storedPaymentMethods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetStoredPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.storedPaymentMethods.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.storedPaymentMethods.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.storedPaymentMethods.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetStoredPaymentMethodsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.storedPaymentMethods.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.storedPaymentMethods.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostStoredPaymentMethodsKey() {
  return ['storedPaymentMethods', '/storedPaymentMethods', 'POST'] as const
}

export function usePostStoredPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.storedPaymentMethods.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.storedPaymentMethods.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.storedPaymentMethods.post>[0]
      options?: Parameters<typeof client.storedPaymentMethods.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostStoredPaymentMethodsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.storedPaymentMethods.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.storedPaymentMethods.post>[0]
        options?: Parameters<typeof client.storedPaymentMethods.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.storedPaymentMethods.post>[0]
            options?: Parameters<typeof client.storedPaymentMethods.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.storedPaymentMethods.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteStoredPaymentMethodsStoredPaymentMethodIdKey() {
  return [
    'storedPaymentMethods',
    '/storedPaymentMethods/{storedPaymentMethodId}',
    'DELETE',
  ] as const
}

export function useDeleteStoredPaymentMethodsStoredPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storedPaymentMethods>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.storedPaymentMethods>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storedPaymentMethods>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[0]
        options: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteStoredPaymentMethodsStoredPaymentMethodIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.storedPaymentMethods>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[0]
        options: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[0]
            options: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client
          .storedPaymentMethods(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCalculateTaxKey() {
  return ['calculateTax', '/calculateTax', 'POST'] as const
}

export function usePostCalculateTax<
  TError = Exclude<Awaited<ReturnType<typeof client.calculateTax.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.calculateTax.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.calculateTax.post>[0]
      options?: Parameters<typeof client.calculateTax.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCalculateTaxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.calculateTax.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.calculateTax.post>[0]
        options?: Parameters<typeof client.calculateTax.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.calculateTax.post>[0]
            options?: Parameters<typeof client.calculateTax.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.calculateTax.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostValidateShopperIdKey() {
  return ['validateShopperId', '/validateShopperId', 'POST'] as const
}

export function usePostValidateShopperId<
  TError = Exclude<Awaited<ReturnType<typeof client.validateShopperId.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.validateShopperId.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.validateShopperId.post>[0]
      options?: Parameters<typeof client.validateShopperId.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostValidateShopperIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.validateShopperId.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.validateShopperId.post>[0]
        options?: Parameters<typeof client.validateShopperId.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.validateShopperId.post>[0]
            options?: Parameters<typeof client.validateShopperId.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.validateShopperId.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostVerifyShopperTaxIdentificationKey() {
  return ['verifyShopperTaxIdentification', '/verifyShopperTaxIdentification', 'POST'] as const
}

export function usePostVerifyShopperTaxIdentification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.verifyShopperTaxIdentification.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.verifyShopperTaxIdentification.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.verifyShopperTaxIdentification.post>[0]
      options?: Parameters<typeof client.verifyShopperTaxIdentification.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostVerifyShopperTaxIdentificationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.verifyShopperTaxIdentification.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.verifyShopperTaxIdentification.post>[0]
        options?: Parameters<typeof client.verifyShopperTaxIdentification.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.verifyShopperTaxIdentification.post>[0]
            options?: Parameters<typeof client.verifyShopperTaxIdentification.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.verifyShopperTaxIdentification.post(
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
