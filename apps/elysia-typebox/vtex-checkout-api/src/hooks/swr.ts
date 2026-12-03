import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getApiKey() {
  return ['api'] as const
}

export function getCheckoutKey() {
  return ['checkout'] as const
}

export function getPostApiCheckoutPubGatewayCallbackOrderGroupKey() {
  return ['api', '/api/checkout/pub/gatewayCallback/{orderGroup}', 'POST'] as const
}

export function usePostApiCheckoutPubGatewayCallbackOrderGroup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.gatewayCallback>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubGatewayCallbackOrderGroupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[0]
        options: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']>[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.gatewayCallback>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .gatewayCallback(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCheckoutPubOrderFormKey(
  options: Parameters<typeof client.api.checkout.pub.orderForm.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/orderForm', keyArgs] as const
}

export function useGetApiCheckoutPubOrderForm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.checkout.pub.orderForm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubOrderFormKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.orderForm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPubOrderForm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.checkout.pub.orderForm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubOrderFormKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pub.orderForm.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.orderForm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCheckoutPubOrderFormOrderFormIdKey(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}', params, keyArgs] as const
}

export function useGetApiCheckoutPubOrderFormOrderFormId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubOrderFormOrderFormIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.orderForm(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPubOrderFormOrderFormId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubOrderFormOrderFormIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.orderForm(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/clientPreferencesData',
    'POST',
  ] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.checkout.pub.orderForm
        >['attachments']['clientPreferencesData']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['clientPreferencesData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientPreferencesData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientPreferencesData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientPreferencesDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['clientPreferencesData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientPreferencesData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientPreferencesData']['post']
        >[1]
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
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['clientPreferencesData']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['clientPreferencesData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .attachments.clientPreferencesData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/clientProfileData',
    'POST',
  ] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.checkout.pub.orderForm
        >['attachments']['clientProfileData']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['clientProfileData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientProfileData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientProfileData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsClientProfileDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['clientProfileData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientProfileData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['clientProfileData']['post']
        >[1]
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
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['clientProfileData']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['clientProfileData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .attachments.clientProfileData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/marketingData',
    'POST',
  ] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['marketingData']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['marketingData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['marketingData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['marketingData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMarketingDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['marketingData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['marketingData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['marketingData']['post']
        >[1]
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
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['marketingData']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['marketingData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .attachments.marketingData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/merchantContextData',
    'POST',
  ] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.api.checkout.pub.orderForm
        >['attachments']['merchantContextData']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['merchantContextData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['merchantContextData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['merchantContextData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsMerchantContextDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['merchantContextData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['merchantContextData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['merchantContextData']['post']
        >[1]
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
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['merchantContextData']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['merchantContextData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .attachments.merchantContextData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/paymentData',
    'POST',
  ] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['paymentData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsPaymentDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['paymentData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['paymentData']['post']
        >[1]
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
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['paymentData']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['paymentData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .attachments.paymentData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/attachments/shippingData',
    'POST',
  ] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingData<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.api.checkout.pub.orderForm>['attachments']['shippingData']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['shippingData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['shippingData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['shippingData']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdAttachmentsShippingDataKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.api.checkout.pub.orderForm
            >['attachments']['shippingData']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['shippingData']['post']
        >[0]
        options: Parameters<
          ReturnType<
            typeof client.api.checkout.pub.orderForm
          >['attachments']['shippingData']['post']
        >[1]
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
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['shippingData']['post']
            >[0]
            options: Parameters<
              ReturnType<
                typeof client.api.checkout.pub.orderForm
              >['attachments']['shippingData']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .attachments.shippingData.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdCouponsKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/coupons', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdCoupons<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdCouponsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']
        >[1]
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
              ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['coupons']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .coupons.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}', 'PUT'] as const
}

export function usePutApiCheckoutPubOrderFormOrderFormIdCustomDataAppId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
        >[1]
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
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
            >[0]
            options: Parameters<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .customData(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}/{appFieldName}',
    'PUT',
  ] as const
}

export function usePutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['put']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['put']
        >[1]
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
              ReturnType<
                ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
              >['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .customData(params2)(params3)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/customData/{appId}/{appFieldName}',
    'DELETE',
  ] as const
}

export function useDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getDeleteApiCheckoutPubOrderFormOrderFormIdCustomDataAppIdAppFieldNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['delete']
        >[0]
        options: Parameters<
          ReturnType<
            ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
          >['delete']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
              >['delete']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['customData']>
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .customData(params2)(params3)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCheckoutPubOrderFormOrderFormIdInstallmentsKey(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: Parameters<
    ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/installments', params, keyArgs] as const
}

export function useGetApiCheckoutPubOrderFormOrderFormIdInstallments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubOrderFormOrderFormIdInstallmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .installments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPubOrderFormOrderFormIdInstallments<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubOrderFormOrderFormIdInstallmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['installments']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .installments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/items', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdItems<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdItemsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']>[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']
        >[1]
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
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .items.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/items/removeAll', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAll<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdItemsRemoveAllKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
        >[1]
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
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['removeAll']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .items.removeAll.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdItemsUpdateKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/items/update', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdItemsUpdate<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdItemsUpdateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
        >[1]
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
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']['update']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .items.update.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceKey() {
  return [
    'api',
    '/api/checkout/pub/orderForm/{orderFormId}/items/{itemIndex}/price',
    'PUT',
  ] as const
}

export function usePutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPrice<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  params2: Parameters<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']
            >['price']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCheckoutPubOrderFormOrderFormIdItemsItemIndexPriceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<typeof client.api.checkout.pub.orderForm>['items']
            >['price']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
        >[0]
        options: Parameters<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['items']>['price']['put']
        >[1]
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
              ReturnType<
                ReturnType<typeof client.api.checkout.pub.orderForm>['items']
              >['price']['put']
            >[0]
            options: Parameters<
              ReturnType<
                ReturnType<typeof client.api.checkout.pub.orderForm>['items']
              >['price']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .items(params2)
          .price.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdMessagesClearKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/messages/clear', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdMessagesClear<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdMessagesClearKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
        >[1]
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
              ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['messages']['clear']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .messages.clear.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPatchApiCheckoutPubOrderFormOrderFormIdProfileKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/profile', 'PATCH'] as const
}

export function usePatchApiCheckoutPubOrderFormOrderFormIdProfile<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPatchApiCheckoutPubOrderFormOrderFormIdProfileKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
        >[1]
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
              ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['profile']['patch']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .profile.patch(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormOrderFormIdTransactionKey() {
  return ['api', '/api/checkout/pub/orderForm/{orderFormId}/transaction', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormOrderFormIdTransaction<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.orderForm>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormOrderFormIdTransactionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
        >[0]
        options: Parameters<
          ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
        >[1]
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
              ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
            >[0]
            options: Parameters<
              ReturnType<typeof client.api.checkout.pub.orderForm>['transaction']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub
          .orderForm(params)
          .transaction.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostApiCheckoutPubOrderFormsSimulationKey() {
  return ['api', '/api/checkout/pub/orderForms/simulation', 'POST'] as const
}

export function usePostApiCheckoutPubOrderFormsSimulation<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
      options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPubOrderFormsSimulationKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pub.orderForms.simulation.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
        options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[0]
            options: Parameters<typeof client.api.checkout.pub.orderForms.simulation.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub.orderForms.simulation.post(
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

export function getPutApiCheckoutPubOrdersKey() {
  return ['api', '/api/checkout/pub/orders', 'PUT'] as const
}

export function usePutApiCheckoutPubOrders<
  TError = Exclude<Awaited<ReturnType<typeof client.api.checkout.pub.orders.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.orders.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.checkout.pub.orders.put>[0]
      options: Parameters<typeof client.api.checkout.pub.orders.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutApiCheckoutPubOrdersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pub.orders.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.checkout.pub.orders.put>[0]
        options: Parameters<typeof client.api.checkout.pub.orders.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.checkout.pub.orders.put>[0]
            options: Parameters<typeof client.api.checkout.pub.orders.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pub.orders.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetApiCheckoutPubPickupPointsKey(
  options: Parameters<(typeof client.api.checkout.pub)['pickup-points']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/pickup-points', keyArgs] as const
}

export function useGetApiCheckoutPubPickupPoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.checkout.pub)['pickup-points']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubPickupPointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub['pickup-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPubPickupPoints<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.api.checkout.pub)['pickup-points']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubPickupPointsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.api.checkout.pub)['pickup-points']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub['pickup-points'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCheckoutPubPostalCodeCountryCodePostalCodeKey(
  params: Parameters<(typeof client.api.checkout.pub)['postal-code']>[0],
  params2: Parameters<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>[0],
) {
  return [
    'api',
    '/api/checkout/pub/postal-code/{countryCode}/{postalCode}',
    params,
    params2,
  ] as const
}

export function useGetApiCheckoutPubPostalCodeCountryCodePostalCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.checkout.pub)['postal-code']>[0],
  params2: Parameters<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubPostalCodeCountryCodePostalCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pub['postal-code'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPubPostalCodeCountryCodePostalCode<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.api.checkout.pub)['postal-code']>[0],
  params2: Parameters<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubPostalCodeCountryCodePostalCodeKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<(typeof client.api.checkout.pub)['postal-code']>>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pub['postal-code'](params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCheckoutPubProfilesKey(
  options: Parameters<typeof client.api.checkout.pub.profiles.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/profiles', keyArgs] as const
}

export function useGetApiCheckoutPubProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.checkout.pub.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPubProfiles<
  TError = Exclude<Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.checkout.pub.profiles.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubProfilesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pub.profiles.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.profiles.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCheckoutPubRegionsRegionIdKey(
  params: Parameters<typeof client.api.checkout.pub.regions>[0],
  options: Parameters<ReturnType<typeof client.api.checkout.pub.regions>['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['api', '/api/checkout/pub/regions/{regionId}', params, keyArgs] as const
}

export function useGetApiCheckoutPubRegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.regions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.checkout.pub.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubRegionsRegionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPubRegionsRegionId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.api.checkout.pub.regions>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.api.checkout.pub.regions>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPubRegionsRegionIdKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.api.checkout.pub.regions>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.api.checkout.pub.regions(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetApiCheckoutPvtConfigurationOrderFormKey() {
  return ['api', '/api/checkout/pvt/configuration/orderForm'] as const
}

export function useGetApiCheckoutPvtConfigurationOrderForm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPvtConfigurationOrderFormKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pvt.configuration.orderForm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPvtConfigurationOrderForm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPvtConfigurationOrderFormKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pvt.configuration.orderForm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCheckoutPvtConfigurationOrderFormKey() {
  return ['api', '/api/checkout/pvt/configuration/orderForm', 'POST'] as const
}

export function usePostApiCheckoutPvtConfigurationOrderForm<
  TError = Exclude<
    Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[0]
      options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPvtConfigurationOrderFormKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.api.checkout.pvt.configuration.orderForm.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[0]
        options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[0]
            options: Parameters<typeof client.api.checkout.pvt.configuration.orderForm.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pvt.configuration.orderForm.post(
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

export function getGetApiCheckoutPvtConfigurationWindowToChangeSellerKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller'] as const
}

export function useGetApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPvtConfigurationWindowToChangeSellerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pvt.configuration['window-to-change-seller'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetApiCheckoutPvtConfigurationWindowToChangeSellerKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.api.checkout.pvt.configuration['window-to-change-seller'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostApiCheckoutPvtConfigurationWindowToChangeSellerKey() {
  return ['api', '/api/checkout/pvt/configuration/window-to-change-seller', 'POST'] as const
}

export function usePostApiCheckoutPvtConfigurationWindowToChangeSeller<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[0]
      options: Parameters<
        (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostApiCheckoutPvtConfigurationWindowToChangeSellerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
        >[0]
        options: Parameters<
          (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
        >[1]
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
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
            >[0]
            options: Parameters<
              (typeof client.api.checkout.pvt.configuration)['window-to-change-seller']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.api.checkout.pvt.configuration[
          'window-to-change-seller'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCheckoutChangeToAnonymousUserOrderFormIdKey(
  params: Parameters<typeof client.checkout.changeToAnonymousUser>[0],
) {
  return ['checkout', '/checkout/changeToAnonymousUser/{orderFormId}', params] as const
}

export function useGetCheckoutChangeToAnonymousUserOrderFormId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout.changeToAnonymousUser>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckoutChangeToAnonymousUserOrderFormIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checkout
          .changeToAnonymousUser(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCheckoutChangeToAnonymousUserOrderFormId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.checkout.changeToAnonymousUser>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCheckoutChangeToAnonymousUserOrderFormIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.checkout.changeToAnonymousUser>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.checkout
          .changeToAnonymousUser(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}
