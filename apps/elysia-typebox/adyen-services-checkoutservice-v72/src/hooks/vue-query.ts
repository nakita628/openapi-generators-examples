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

export function getPostApplePaySessionsMutationKey() {
  return ['applePay', '/applePay/sessions', 'POST'] as const
}

export function getPostApplePaySessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.applePay.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.applePay.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.applePay.sessions.post>[0]
      options?: Parameters<typeof client.applePay.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostApplePaySessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.applePay.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostApplePaySessions<
  TError = Exclude<Awaited<ReturnType<typeof client.applePay.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.applePay.sessions.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.applePay.sessions.post>[0]
            options?: Parameters<typeof client.applePay.sessions.post>[1]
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
  const mutationDefaults = getPostApplePaySessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCancelsMutationKey() {
  return ['cancels', '/cancels', 'POST'] as const
}

export function getPostCancelsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cancels.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cancels.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cancels.post>[0]
      options?: Parameters<typeof client.cancels.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCancelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cancels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCancels<
  TError = Exclude<Awaited<ReturnType<typeof client.cancels.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cancels.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cancels.post>[0]
            options?: Parameters<typeof client.cancels.post>[1]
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
  const mutationDefaults = getPostCancelsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostCardDetailsMutationKey() {
  return ['cardDetails', '/cardDetails', 'POST'] as const
}

export function getPostCardDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.cardDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.cardDetails.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.cardDetails.post>[0]
      options?: Parameters<typeof client.cardDetails.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCardDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.cardDetails.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCardDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.cardDetails.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.cardDetails.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.cardDetails.post>[0]
            options?: Parameters<typeof client.cardDetails.post>[1]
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
  const mutationDefaults = getPostCardDetailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDonationCampaignsMutationKey() {
  return ['donationCampaigns', '/donationCampaigns', 'POST'] as const
}

export function getPostDonationCampaignsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.donationCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.donationCampaigns.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.donationCampaigns.post>[0]
      options?: Parameters<typeof client.donationCampaigns.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDonationCampaignsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.donationCampaigns.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDonationCampaigns<
  TError = Exclude<Awaited<ReturnType<typeof client.donationCampaigns.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.donationCampaigns.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.donationCampaigns.post>[0]
            options?: Parameters<typeof client.donationCampaigns.post>[1]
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
  const mutationDefaults = getPostDonationCampaignsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostDonationsMutationKey() {
  return ['donations', '/donations', 'POST'] as const
}

export function getPostDonationsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.donations.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.donations.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.donations.post>[0]
      options?: Parameters<typeof client.donations.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostDonationsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.donations.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostDonations<
  TError = Exclude<Awaited<ReturnType<typeof client.donations.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.donations.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.donations.post>[0]
            options?: Parameters<typeof client.donations.post>[1]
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
  const mutationDefaults = getPostDonationsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostForwardMutationKey() {
  return ['forward', '/forward', 'POST'] as const
}

export function getPostForwardMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.forward.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.forward.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.forward.post>[0]
      options?: Parameters<typeof client.forward.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostForwardMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.forward.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostForward<
  TError = Exclude<Awaited<ReturnType<typeof client.forward.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.forward.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.forward.post>[0]
            options?: Parameters<typeof client.forward.post>[1]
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
  const mutationDefaults = getPostForwardMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersMutationKey() {
  return ['orders', '/orders', 'POST'] as const
}

export function getPostOrdersMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.post>[0]
      options?: Parameters<typeof client.orders.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.orders.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.orders.post>[0]
            options?: Parameters<typeof client.orders.post>[1]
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
  const mutationDefaults = getPostOrdersMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOrdersCancelMutationKey() {
  return ['orders', '/orders/cancel', 'POST'] as const
}

export function getPostOrdersCancelMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.orders.cancel.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.orders.cancel.post>[0]
      options?: Parameters<typeof client.orders.cancel.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOrdersCancelMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.orders.cancel.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOrdersCancel<
  TError = Exclude<Awaited<ReturnType<typeof client.orders.cancel.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.orders.cancel.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.orders.cancel.post>[0]
            options?: Parameters<typeof client.orders.cancel.post>[1]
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
  const mutationDefaults = getPostOrdersCancelMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostOriginKeysMutationKey() {
  return ['originKeys', '/originKeys', 'POST'] as const
}

export function getPostOriginKeysMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.originKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.originKeys.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.originKeys.post>[0]
      options?: Parameters<typeof client.originKeys.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostOriginKeysMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.originKeys.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostOriginKeys<
  TError = Exclude<Awaited<ReturnType<typeof client.originKeys.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.originKeys.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.originKeys.post>[0]
            options?: Parameters<typeof client.originKeys.post>[1]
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
  const mutationDefaults = getPostOriginKeysMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentLinksMutationKey() {
  return ['paymentLinks', '/paymentLinks', 'POST'] as const
}

export function getPostPaymentLinksMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentLinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.paymentLinks.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.paymentLinks.post>[0]
      options?: Parameters<typeof client.paymentLinks.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentLinksMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentLinks.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentLinks<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentLinks.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.paymentLinks.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.paymentLinks.post>[0]
            options?: Parameters<typeof client.paymentLinks.post>[1]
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
  const mutationDefaults = getPostPaymentLinksMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPaymentLinksLinkIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentLinks>[0]>,
) {
  return ['paymentLinks', '/paymentLinks/{linkId}', toValue(params)] as const
}

export function getPaymentLinksLinkIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentLinks>[0]>,
  options?: Parameters<ReturnType<typeof client.paymentLinks>['get']>[0],
) {
  return {
    queryKey: computed(() => getPaymentLinksLinkIdQueryKey(params)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .paymentLinks(toValue(params))
        .get({ ...options, fetch: { ...options?.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function usePaymentLinksLinkId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>['error'],
    null
  >,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentLinks>[0]>,
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getPaymentLinksLinkIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<typeof client.paymentLinks>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getPaymentLinksLinkIdQueryKey(params)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .paymentLinks(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions?.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchPaymentLinksLinkIdMutationKey() {
  return ['paymentLinks', '/paymentLinks/{linkId}', 'PATCH'] as const
}

export function getPatchPaymentLinksLinkIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.paymentLinks>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchPaymentLinksLinkIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentLinks(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchPaymentLinksLinkId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['patch']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.paymentLinks>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.paymentLinks>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.paymentLinks>['patch']>[1]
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
  const mutationDefaults = getPatchPaymentLinksLinkIdMutationOptions<TError, TOnMutateResult>(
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

export function getPostPaymentMethodsMutationKey() {
  return ['paymentMethods', '/paymentMethods', 'POST'] as const
}

export function getPostPaymentMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.paymentMethods.post>[0]
      options?: Parameters<typeof client.paymentMethods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentMethods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.paymentMethods.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.paymentMethods.post>[0]
            options?: Parameters<typeof client.paymentMethods.post>[1]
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
  const mutationDefaults = getPostPaymentMethodsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentMethodsBalanceMutationKey() {
  return ['paymentMethods', '/paymentMethods/balance', 'POST'] as const
}

export function getPostPaymentMethodsBalanceMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.balance.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.paymentMethods.balance.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.paymentMethods.balance.post>[0]
      options?: Parameters<typeof client.paymentMethods.balance.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentMethodsBalanceMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paymentMethods.balance.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentMethodsBalance<
  TError = Exclude<Awaited<ReturnType<typeof client.paymentMethods.balance.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.paymentMethods.balance.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.paymentMethods.balance.post>[0]
            options?: Parameters<typeof client.paymentMethods.balance.post>[1]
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
  const mutationDefaults = getPostPaymentMethodsBalanceMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentsMutationKey() {
  return ['payments', '/payments', 'POST'] as const
}

export function getPostPaymentsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.post>[0]
      options?: Parameters<typeof client.payments.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPayments<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.payments.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.payments.post>[0]
            options?: Parameters<typeof client.payments.post>[1]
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
  const mutationDefaults = getPostPaymentsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentsDetailsMutationKey() {
  return ['payments', '/payments/details', 'POST'] as const
}

export function getPostPaymentsDetailsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.details.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.payments.details.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.payments.details.post>[0]
      options?: Parameters<typeof client.payments.details.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsDetailsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments.details.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.payments.details.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.payments.details.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.payments.details.post>[0]
            options?: Parameters<typeof client.payments.details.post>[1]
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
  const mutationDefaults = getPostPaymentsDetailsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostPaymentsPaymentPspReferenceAmountUpdatesMutationKey() {
  return ['payments', '/payments/{paymentPspReference}/amountUpdates', 'POST'] as const
}

export function getPostPaymentsPaymentPspReferenceAmountUpdatesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['amountUpdates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['amountUpdates']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsPaymentPspReferenceAmountUpdatesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .payments(toValue(params))
        .amountUpdates.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsPaymentPspReferenceAmountUpdates<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['amountUpdates']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['amountUpdates']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['amountUpdates']['post']>[1]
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
  const mutationDefaults = getPostPaymentsPaymentPspReferenceAmountUpdatesMutationOptions<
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

export function getPostPaymentsPaymentPspReferenceCancelsMutationKey() {
  return ['payments', '/payments/{paymentPspReference}/cancels', 'POST'] as const
}

export function getPostPaymentsPaymentPspReferenceCancelsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['cancels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['cancels']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsPaymentPspReferenceCancelsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments(toValue(params)).cancels.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsPaymentPspReferenceCancels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['cancels']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['cancels']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['cancels']['post']>[1]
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
  const mutationDefaults = getPostPaymentsPaymentPspReferenceCancelsMutationOptions<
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

export function getPostPaymentsPaymentPspReferenceCapturesMutationKey() {
  return ['payments', '/payments/{paymentPspReference}/captures', 'POST'] as const
}

export function getPostPaymentsPaymentPspReferenceCapturesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['captures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['captures']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payments>['captures']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments>['captures']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsPaymentPspReferenceCapturesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments(toValue(params)).captures.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsPaymentPspReferenceCaptures<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['captures']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['captures']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payments>['captures']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['captures']['post']>[1]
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
  const mutationDefaults = getPostPaymentsPaymentPspReferenceCapturesMutationOptions<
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

export function getPostPaymentsPaymentPspReferenceRefundsMutationKey() {
  return ['payments', '/payments/{paymentPspReference}/refunds', 'POST'] as const
}

export function getPostPaymentsPaymentPspReferenceRefundsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['refunds']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsPaymentPspReferenceRefundsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments(toValue(params)).refunds.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsPaymentPspReferenceRefunds<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['refunds']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['refunds']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['refunds']['post']>[1]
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
  const mutationDefaults = getPostPaymentsPaymentPspReferenceRefundsMutationOptions<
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

export function getPostPaymentsPaymentPspReferenceReversalsMutationKey() {
  return ['payments', '/payments/{paymentPspReference}/reversals', 'POST'] as const
}

export function getPostPaymentsPaymentPspReferenceReversalsMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['reversals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.payments>['reversals']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[0]
      options?: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaymentsPaymentPspReferenceReversalsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.payments(toValue(params)).reversals.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaymentsPaymentPspReferenceReversals<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.payments>['reversals']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.payments>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.payments>['reversals']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[0]
            options?: Parameters<ReturnType<typeof client.payments>['reversals']['post']>[1]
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
  const mutationDefaults = getPostPaymentsPaymentPspReferenceReversalsMutationOptions<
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

export function getPostPaypalUpdateOrderMutationKey() {
  return ['paypal', '/paypal/updateOrder', 'POST'] as const
}

export function getPostPaypalUpdateOrderMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.paypal.updateOrder.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.paypal.updateOrder.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.paypal.updateOrder.post>[0]
      options?: Parameters<typeof client.paypal.updateOrder.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPaypalUpdateOrderMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.paypal.updateOrder.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostPaypalUpdateOrder<
  TError = Exclude<Awaited<ReturnType<typeof client.paypal.updateOrder.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.paypal.updateOrder.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.paypal.updateOrder.post>[0]
            options?: Parameters<typeof client.paypal.updateOrder.post>[1]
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
  const mutationDefaults = getPostPaypalUpdateOrderMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostSessionsMutationKey() {
  return ['sessions', '/sessions', 'POST'] as const
}

export function getPostSessionsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.sessions.post>[0]
      options?: Parameters<typeof client.sessions.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSessionsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostSessions<
  TError = Exclude<Awaited<ReturnType<typeof client.sessions.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.sessions.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.sessions.post>[0]
            options?: Parameters<typeof client.sessions.post>[1]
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
  const mutationDefaults = getPostSessionsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getSessionsSessionIdQueryKey(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options: Parameters<ReturnType<typeof client.sessions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['sessions', '/sessions/{sessionId}', toValue(params), keyArgs] as const
}

export function getSessionsSessionIdQueryOptions(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options: Parameters<ReturnType<typeof client.sessions>['get']>[0],
) {
  return {
    queryKey: computed(() => getSessionsSessionIdQueryKey(params, options)),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client
        .sessions(toValue(params))
        .get({ ...options, fetch: { ...options.fetch, signal } })
      if (error) throw error
      return data
    },
  }
}

export function useSessionsSessionId<
  TData = Extract<
    Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>['error'], null>,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['get']>>,
            { error: null }
          >['data'],
          ReturnType<typeof getSessionsSessionIdQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<ReturnType<typeof client.sessions>['get']>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options
  return useQuery(
    {
      ...queryOptions,
      queryKey: computed(() => getSessionsSessionIdQueryKey(params, clientOptions)),
      queryFn: async ({ signal }) => {
        const { data, error } = await client
          .sessions(toValue(params))
          .get({ ...clientOptions, fetch: { ...clientOptions.fetch, signal } })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPatchSessionsSessionIdMutationKey() {
  return ['sessions', '/sessions/{sessionId}', 'PATCH'] as const
}

export function getPatchSessionsSessionIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
      options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPatchSessionsSessionIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.sessions(toValue(params)).patch(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePatchSessionsSessionId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.sessions>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.sessions>['patch']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<typeof client.sessions>['patch']>[0]
            options?: Parameters<ReturnType<typeof client.sessions>['patch']>[1]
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
  const mutationDefaults = getPatchSessionsSessionIdMutationOptions<TError, TOnMutateResult>(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getStoredPaymentMethodsQueryKey(
  options?: Parameters<typeof client.storedPaymentMethods.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['storedPaymentMethods', '/storedPaymentMethods', keyArgs] as const
}

export function getStoredPaymentMethodsQueryOptions(
  options?: Parameters<typeof client.storedPaymentMethods.get>[0],
) {
  return {
    queryKey: getStoredPaymentMethodsQueryKey(options),
    queryFn: async ({ signal }: QueryFunctionContext) => {
      const { data, error } = await client.storedPaymentMethods.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  }
}

export function useStoredPaymentMethods<
  TData = Extract<
    Awaited<ReturnType<typeof client.storedPaymentMethods.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.storedPaymentMethods.get>>['error'], null>,
>(
  options?: {
    query?: Omit<
      Extract<
        UseQueryOptions<
          Extract<
            Awaited<ReturnType<typeof client.storedPaymentMethods.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          Extract<
            Awaited<ReturnType<typeof client.storedPaymentMethods.get>>,
            { error: null }
          >['data'],
          ReturnType<typeof getStoredPaymentMethodsQueryKey>
        >,
        { queryKey: unknown }
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.storedPaymentMethods.get>[0]
  },
  queryClient?: QueryClient,
) {
  const { query: queryOptions, options: clientOptions } = options ?? {}
  return useQuery(
    {
      ...queryOptions,
      queryKey: getStoredPaymentMethodsQueryKey(clientOptions),
      queryFn: async ({ signal }) => {
        const { data, error } = await client.storedPaymentMethods.get({
          ...clientOptions,
          fetch: { ...clientOptions?.fetch, signal },
        })
        if (error) throw error
        return data
      },
    },
    queryClient,
  )
}

export function getPostStoredPaymentMethodsMutationKey() {
  return ['storedPaymentMethods', '/storedPaymentMethods', 'POST'] as const
}

export function getPostStoredPaymentMethodsMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.storedPaymentMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.storedPaymentMethods.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.storedPaymentMethods.post>[0]
      options?: Parameters<typeof client.storedPaymentMethods.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostStoredPaymentMethodsMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.storedPaymentMethods.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostStoredPaymentMethods<
  TError = Exclude<Awaited<ReturnType<typeof client.storedPaymentMethods.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.storedPaymentMethods.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.storedPaymentMethods.post>[0]
            options?: Parameters<typeof client.storedPaymentMethods.post>[1]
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
  const mutationDefaults = getPostStoredPaymentMethodsMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getDeleteStoredPaymentMethodsStoredPaymentMethodIdMutationKey() {
  return [
    'storedPaymentMethods',
    '/storedPaymentMethods/{storedPaymentMethodId}',
    'DELETE',
  ] as const
}

export function getDeleteStoredPaymentMethodsStoredPaymentMethodIdMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storedPaymentMethods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: MaybeRefOrGetter<Parameters<typeof client.storedPaymentMethods>[0]>) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.storedPaymentMethods>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[0]
      options: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeleteStoredPaymentMethodsStoredPaymentMethodIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client
        .storedPaymentMethods(toValue(params))
        .delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function useDeleteStoredPaymentMethodsStoredPaymentMethodId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.storedPaymentMethods>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: MaybeRefOrGetter<Parameters<typeof client.storedPaymentMethods>[0]>,
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.storedPaymentMethods>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[0]
            options: Parameters<ReturnType<typeof client.storedPaymentMethods>['delete']>[1]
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
  const mutationDefaults = getDeleteStoredPaymentMethodsStoredPaymentMethodIdMutationOptions<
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

export function getPostCalculateTaxMutationKey() {
  return ['calculateTax', '/calculateTax', 'POST'] as const
}

export function getPostCalculateTaxMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.calculateTax.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.calculateTax.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.calculateTax.post>[0]
      options?: Parameters<typeof client.calculateTax.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCalculateTaxMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.calculateTax.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostCalculateTax<
  TError = Exclude<Awaited<ReturnType<typeof client.calculateTax.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<Awaited<ReturnType<typeof client.calculateTax.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.calculateTax.post>[0]
            options?: Parameters<typeof client.calculateTax.post>[1]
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
  const mutationDefaults = getPostCalculateTaxMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostValidateShopperIdMutationKey() {
  return ['validateShopperId', '/validateShopperId', 'POST'] as const
}

export function getPostValidateShopperIdMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.validateShopperId.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.validateShopperId.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.validateShopperId.post>[0]
      options?: Parameters<typeof client.validateShopperId.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostValidateShopperIdMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.validateShopperId.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostValidateShopperId<
  TError = Exclude<Awaited<ReturnType<typeof client.validateShopperId.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.validateShopperId.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.validateShopperId.post>[0]
            options?: Parameters<typeof client.validateShopperId.post>[1]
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
  const mutationDefaults = getPostValidateShopperIdMutationOptions<TError, TOnMutateResult>()
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}

export function getPostVerifyShopperTaxIdentificationMutationKey() {
  return ['verifyShopperTaxIdentification', '/verifyShopperTaxIdentification', 'POST'] as const
}

export function getPostVerifyShopperTaxIdentificationMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.verifyShopperTaxIdentification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.verifyShopperTaxIdentification.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.verifyShopperTaxIdentification.post>[0]
      options?: Parameters<typeof client.verifyShopperTaxIdentification.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostVerifyShopperTaxIdentificationMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.verifyShopperTaxIdentification.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostVerifyShopperTaxIdentification<
  TError = Exclude<
    Awaited<ReturnType<typeof client.verifyShopperTaxIdentification.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: {
    mutation?: Omit<
      Extract<
        UseMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.verifyShopperTaxIdentification.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.verifyShopperTaxIdentification.post>[0]
            options?: Parameters<typeof client.verifyShopperTaxIdentification.post>[1]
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
  const mutationDefaults = getPostVerifyShopperTaxIdentificationMutationOptions<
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
